import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mic, MicOff, Timer, Award, Sparkles, ArrowRight, RefreshCcw, ChevronLeft, Brain, MessageSquare, Star, Zap, Loader2, HelpCircle, Lightbulb } from 'lucide-react';
import { analyzeSpeakingSession } from '../services/geminiService';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp, query, where, orderBy, limit, getDocs } from 'firebase/firestore';
import { auth } from '../lib/firebase';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId: string | undefined;
    email: string | null | undefined;
    emailVerified: boolean | undefined;
    isAnonymous: boolean | undefined;
    tenantId: string | null | undefined;
    providerInfo: {
      providerId: string;
      displayName: string | null;
      email: string | null;
      photoUrl: string | null;
    }[];
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData.map(provider => ({
        providerId: provider.providerId,
        displayName: provider.displayName,
        email: provider.email,
        photoUrl: provider.photoURL
      })) || []
    },
    operationType,
    path
  }
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

interface SpeakingActivityProps {
  userId: string;
  onClose: () => void;
}

const LEVELS = ['Beginner', 'Intermediate', 'Advanced'] as const;
type Level = typeof LEVELS[number];

const TOPICS: Record<Level, string[]> = {
  Beginner: [
    'My Family', 'My Favorite Food', 'My School', 'Daily Routine', 'My Hobbies',
    'My Best Friend', 'My House', 'The Weather Today', 'My Favorite Animal', 'Weekend Plans',
    'My Classroom', 'Colors and Shapes', 'Numbers and Counting', 'My Favorite Toy', 'A Day at the Park',
    'My Favorite Season', 'My Birthday', 'My Pet', 'My Neighborhood', 'My Favorite Book'
  ],
  Intermediate: [
    'A Memorable Trip', 'The Importance of Education', 'Traditional Arab Culture', 'Future Career Goals', 'Environmental Protection',
    'Social Media Pros and Cons', 'Healthy Living Habits', 'My Role Model', 'Learning a New Language', 'Technology in Schools',
    'The Benefits of Reading', 'Team Sports vs Individual Sports', 'Public Transport in My City', 'A Famous Person I Admire', 'The Future of Cities',
    'The Impact of Music', 'Cooking and Recipes', 'Shopping Habits', 'The Best Job in the World', 'Life in the Countryside vs City'
  ],
  Advanced: [
    'The Impact of Technology on Society', 'Global Economic Challenges', 'The Role of Artificial Intelligence', 'Cultural Diversity and Inclusion', 'Sustainable Development Goals',
    'Ethics in Modern Science', 'The Future of Remote Work', 'Space Exploration Benefits', 'Preserving Cultural Heritage', 'Mental Health Awareness',
    'The Philosophy of Happiness', 'Universal Basic Income', 'The Ethics of Genetic Engineering', 'Cybersecurity in the 21st Century', 'Climate Change Mitigation',
    'The Evolution of Human Language', 'The Impact of Globalization', 'The Future of Energy', 'Human Rights in the Digital Age', 'The Psychology of Success'
  ]
};

const HELP_CONTENT: Record<string, { phrases: string[], vocab: string[] }> = {
  'My Family': {
    phrases: ['I have a big/small family...', 'There are five people in my family...', 'I live with my...', 'My father is a...', 'I love my family because...'],
    vocab: ['Parents', 'Siblings', 'Supportive', 'Traditions', 'Gathering', 'Relatives', 'Generous']
  },
  'My Favorite Food': {
    phrases: ['My favorite dish is...', 'I love eating...', 'It tastes delicious because...', 'I usually eat it for...', 'The main ingredients are...'],
    vocab: ['Ingredients', 'Spices', 'Healthy', 'Homemade', 'Flavorful', 'Cuisine', 'Nutritious']
  },
  'A Memorable Trip': {
    phrases: ['Last summer, I went to...', 'The most exciting part was...', 'I will never forget...', 'We traveled by...', 'The scenery was...'],
    vocab: ['Destination', 'Sightseeing', 'Experience', 'Breathtaking', 'Souvenirs', 'Itinerary', 'Adventure']
  },
  'The Impact of Technology on Society': {
    phrases: ['Technology has changed how we...', 'One major advantage is...', 'However, there are concerns about...', 'In the future, I believe...', 'Digital tools have made life...'],
    vocab: ['Innovation', 'Connectivity', 'Efficiency', 'Privacy', 'Automation', 'Digitalization', 'Paradigm shift']
  },
  'My Hobbies': {
    phrases: ['In my free time, I like to...', 'I started this hobby when...', 'It helps me relax because...', 'I usually do this with...', 'My hobby is important to me because...'],
    vocab: ['Pastime', 'Leisure', 'Creative', 'Skill', 'Enthusiastic', 'Recreation', 'Passion']
  },
  'The Role of Artificial Intelligence': {
    phrases: ['AI is becoming part of...', 'Many people worry that...', 'On the other hand, AI can...', 'I think the most useful application is...', 'We need to consider the ethics of...'],
    vocab: ['Algorithms', 'Machine Learning', 'Neural Networks', 'Ethics', 'Automation', 'Intelligence', 'Revolutionary']
  },
  'The Importance of Education': {
    phrases: ['Education is the key to...', 'Schools provide us with...', 'Learning helps people to...', 'A good education can lead to...', 'I believe that every child should...'],
    vocab: ['Knowledge', 'Opportunity', 'Development', 'Academic', 'Literacy', 'Empowerment', 'Foundation']
  },
  'Traditional Arab Culture': {
    phrases: ['Arab culture is known for...', 'Hospitality is a core value in...', 'Traditional food includes...', 'Celebrations like Eid are...', 'The Arabic language is...'],
    vocab: ['Heritage', 'Hospitality', 'Generosity', 'Customs', 'Calligraphy', 'Festivities', 'Ancestry']
  },
  'Environmental Protection': {
    phrases: ['We must protect our planet because...', 'Pollution is a major problem in...', 'Recycling can help to...', 'Renewable energy is the future of...', 'Small changes can make a big...'],
    vocab: ['Sustainability', 'Conservation', 'Ecosystem', 'Biodiversity', 'Climate', 'Pollution', 'Resources']
  },
  'Social Media Pros and Cons': {
    phrases: ['Social media allows us to...', 'One benefit is staying connected with...', 'On the other hand, it can be...', 'Privacy is a major concern on...', 'I think people spend too much time...'],
    vocab: ['Connectivity', 'Influence', 'Platform', 'Engagement', 'Privacy', 'Addiction', 'Information']
  },
  // Default help for others
  'default': {
    phrases: ['I would like to talk about...', 'In my opinion...', 'For example...', 'To conclude...', 'Another point is...', 'This topic is interesting because...'],
    vocab: ['Interesting', 'Important', 'Specifically', 'Furthermore', 'Consequently', 'Significant', 'Essential']
  }
};

export default function SpeakingActivity({ userId, onClose }: SpeakingActivityProps) {
  const [step, setStep] = useState<'level' | 'topic' | 'practice' | 'feedback'>('level');
  const [selectedLevel, setSelectedLevel] = useState<Level | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [timeLeft, setTimeLeft] = useState(180); // 3 minutes
  const [feedback, setFeedback] = useState<any>(null);
  const [isLoadingFeedback, setIsLoadingFeedback] = useState(false);
  const [lastSession, setLastSession] = useState<any>(null);
  const [showHelp, setShowHelp] = useState(false);

  const recognitionRef = useRef<any>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Load last session to suggest level
  useEffect(() => {
    if (!userId || userId.includes('bypass')) return;

    const fetchLastSession = async () => {
      try {
        const q = query(
          collection(db, 'speaking_sessions'),
          where('uid', '==', userId),
          orderBy('timestamp', 'desc'),
          limit(1)
        );
        const snapshot = await getDocs(q);
        if (!snapshot.empty) {
          const data = snapshot.docs[0].data();
          setLastSession(data);
          setSelectedLevel(data.level as Level);
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.LIST, 'speaking_sessions');
      }
    };
    fetchLastSession();
  }, [userId]);

  useEffect(() => {
    if (isRecording && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      stopRecording();
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRecording, timeLeft]);

  const startRecording = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Speech recognition is not supported in this browser.');
      return;
    }

    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }

    recognitionRef.current = new SpeechRecognition();
    recognitionRef.current.continuous = true;
    recognitionRef.current.interimResults = true;
    recognitionRef.current.lang = 'en-US';

    recognitionRef.current.onstart = () => {
      setIsRecording(true);
      console.log('Recognition started');
    };

    recognitionRef.current.onresult = (event: any) => {
      let currentTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        currentTranscript += event.results[i][0].transcript;
      }
      if (currentTranscript) {
        setTranscript(prev => {
          // If the last character isn't a space, add one if needed
          const base = prev.trim();
          return base ? `${base} ${currentTranscript.trim()}` : currentTranscript.trim();
        });
      }
    };

    recognitionRef.current.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      if (event.error === 'not-allowed') {
        alert('Microphone access denied. Please enable it in your browser settings.');
      }
      setIsRecording(false);
    };

    recognitionRef.current.onend = () => {
      console.log('Recognition ended');
      // If we are still supposed to be recording, restart it (browser sometimes stops it)
      if (isRecording) {
        try {
          recognitionRef.current.start();
        } catch (e) {
          setIsRecording(false);
        }
      }
    };

    try {
      recognitionRef.current.start();
    } catch (error) {
      console.error('Failed to start recognition:', error);
      setIsRecording(false);
    }
  };

  const stopRecording = async () => {
    setIsRecording(false);
    if (recognitionRef.current) {
      recognitionRef.current.onend = null; // Prevent restart
      recognitionRef.current.stop();
    }
    if (timerRef.current) clearInterval(timerRef.current);
    
    if (transcript.trim().split(' ').length > 5) {
      handleFinish();
    }
  };

  const handleFinish = async () => {
    setIsLoadingFeedback(true);
    setStep('feedback');
    try {
      const aiFeedback = await analyzeSpeakingSession(transcript, selectedLevel!, selectedTopic!);
      setFeedback(aiFeedback);
      
      // Save to Firestore (only if not bypassed)
      if (userId && !userId.includes('bypass')) {
        try {
          await addDoc(collection(db, 'speaking_sessions'), {
            uid: userId,
            level: selectedLevel,
            topic: selectedTopic,
            transcript,
            feedback: aiFeedback,
            duration: 180 - timeLeft,
            timestamp: serverTimestamp()
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, 'speaking_sessions');
        }
      }
    } catch (error) {
      console.error('Error generating feedback:', error);
    } finally {
      setIsLoadingFeedback(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 overflow-y-auto">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-4xl bg-[#0a0a0a] border border-white/10 rounded-[2rem] overflow-hidden shadow-2xl relative"
      >
        {/* Passionate Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/20 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-orange-600/20 blur-[120px] rounded-full" />
        </div>

        <div className="relative z-10 p-8 md:p-12">
          {/* Header */}
          <div className="flex items-center justify-between mb-12">
            <button 
              onClick={onClose}
              className="p-3 bg-white/5 hover:bg-white/10 rounded-full transition-colors border border-white/10"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-orange-500 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/20">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white tracking-tight">Speaking Lab</h2>
            </div>
            <div className="w-12" /> {/* Spacer */}
          </div>

          <AnimatePresence mode="wait">
            {step === 'level' && (
              <motion.div 
                key="level"
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -20, opacity: 0 }}
                className="space-y-8"
              >
                <div className="text-center space-y-4">
                  <h3 className="text-4xl md:text-5xl font-black text-white leading-tight">
                    Choose Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-orange-400">Vibe</span>
                  </h3>
                  <p className="text-white/50 text-lg">Select a level that matches your current energy.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {LEVELS.map((level) => (
                    <button
                      key={level}
                      onClick={() => {
                        setSelectedLevel(level);
                        setStep('topic');
                      }}
                      className={`group relative p-8 rounded-3xl border transition-all duration-500 text-left overflow-hidden ${
                        selectedLevel === level 
                          ? 'bg-white/10 border-white/30 scale-[1.02]' 
                          : 'bg-white/5 border-white/10 hover:border-white/20'
                      }`}
                    >
                      <div className="relative z-10 space-y-4">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                          level === 'Beginner' ? 'bg-emerald-500/20 text-emerald-400' :
                          level === 'Intermediate' ? 'bg-blue-500/20 text-blue-400' :
                          'bg-purple-500/20 text-purple-400'
                        }`}>
                          {level === 'Beginner' ? <Zap className="w-6 h-6" /> :
                           level === 'Intermediate' ? <MessageSquare className="w-6 h-6" /> :
                           <Brain className="w-6 h-6" />}
                        </div>
                        <div>
                          <h4 className="text-xl font-bold text-white">{level}</h4>
                          <p className="text-white/40 text-sm mt-1">
                            {level === 'Beginner' ? 'Start your journey here.' :
                             level === 'Intermediate' ? 'Level up your expression.' :
                             'Master complex discussions.'}
                          </p>
                        </div>
                      </div>
                      {lastSession?.level === level && (
                        <div className="absolute top-4 right-4 px-3 py-1 bg-white/10 rounded-full text-[10px] font-bold text-white/60 uppercase tracking-widest border border-white/10">
                          Current Level
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 'topic' && (
              <motion.div 
                key="topic"
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -20, opacity: 0 }}
                className="space-y-8"
              >
                <div className="text-center space-y-4">
                  <h3 className="text-4xl md:text-5xl font-black text-white leading-tight">
                    What's on Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-400">Mind?</span>
                  </h3>
                  <p className="text-white/50 text-lg">Pick a topic that sparks your passion.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
                  {TOPICS[selectedLevel!].map((topic) => (
                    <button
                      key={topic}
                      onClick={() => {
                        setSelectedTopic(topic);
                        setStep('practice');
                      }}
                      className="p-6 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-2xl text-left transition-all group flex items-center justify-between"
                    >
                      <span className="text-white font-medium">{topic}</span>
                      <ArrowRight className="w-5 h-5 text-white/20 group-hover:text-white group-hover:translate-x-1 transition-all" />
                    </button>
                  ))}
                </div>

                <div className="text-center">
                  <button 
                    onClick={() => setStep('level')}
                    className="text-white/40 hover:text-white text-sm font-medium transition-colors"
                  >
                    Change Level
                  </button>
                </div>
              </motion.div>
            )}

            {step === 'practice' && (
              <motion.div 
                key="practice"
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="space-y-12 text-center"
              >
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10 text-white/60 text-sm font-medium">
                    <Star className="w-4 h-4 text-orange-400" />
                    {selectedLevel} • {selectedTopic}
                  </div>
                  <h3 className="text-4xl font-black text-white">Let Your Voice Be Heard</h3>
                </div>

                {/* Timer & Visualizer */}
                <div className="relative flex flex-col items-center justify-center gap-8">
                  <div className="w-48 h-48 rounded-full border-4 border-white/5 flex items-center justify-center relative">
                    {isRecording && (
                      <motion.div 
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="absolute inset-0 bg-purple-500/20 rounded-full blur-2xl"
                      />
                    )}
                    <div className="text-4xl font-mono font-bold text-white">
                      {formatTime(timeLeft)}
                    </div>
                  </div>

                  <div className="space-y-6 w-full max-w-lg">
                    <button
                      onClick={isRecording ? stopRecording : startRecording}
                      className={`w-24 h-24 rounded-full flex items-center justify-center transition-all duration-500 shadow-2xl ${
                        isRecording 
                          ? 'bg-red-500 hover:bg-red-600 scale-110 shadow-red-500/20' 
                          : 'bg-gradient-to-br from-purple-500 to-orange-500 hover:scale-110 shadow-purple-500/20'
                      }`}
                    >
                      {isRecording ? <MicOff className="w-10 h-10 text-white" /> : <Mic className="w-10 h-10 text-white" />}
                    </button>
                    <p className="text-white/60 font-medium">
                      {isRecording ? 'Recording... Speak clearly into your mic.' : 'Tap the mic to start your 3-minute practice.'}
                    </p>
                  </div>
                </div>

                {/* Live Transcript */}
                <div className="relative group">
                  <div className="bg-white/5 border border-white/10 rounded-3xl p-8 min-h-[160px] max-h-[240px] overflow-y-auto text-left">
                    <p className="text-white/80 leading-relaxed text-lg italic">
                      {transcript || "Your transcript will appear here as you speak..."}
                    </p>
                  </div>
                  
                  {/* Help Button */}
                  <button
                    onClick={() => setShowHelp(!showHelp)}
                    className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-xl border border-white/10 transition-all flex items-center gap-2 text-white/60 hover:text-white"
                  >
                    <HelpCircle className="w-5 h-5" />
                    <span className="text-xs font-bold uppercase tracking-widest">Need Help?</span>
                  </button>
                </div>

                {/* Help Content Overlay */}
                <AnimatePresence>
                  {showHelp && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="bg-gradient-to-br from-purple-900/40 to-orange-900/40 border border-white/20 rounded-3xl p-6 text-left space-y-6 backdrop-blur-md"
                    >
                      <div className="flex items-center gap-2 text-orange-400">
                        <Lightbulb className="w-5 h-5" />
                        <h4 className="font-bold uppercase tracking-widest text-sm">Ideas for {selectedTopic}</h4>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Starting Phrases</p>
                          <div className="space-y-2">
                            {(HELP_CONTENT[selectedTopic!] || HELP_CONTENT['default']).phrases.map((phrase, i) => (
                              <p key={i} className="text-white/80 text-sm bg-white/5 p-2 rounded-lg border border-white/5">
                                "{phrase}"
                              </p>
                            ))}
                          </div>
                        </div>
                        <div className="space-y-3">
                          <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Key Vocabulary</p>
                          <div className="flex flex-wrap gap-2">
                            {(HELP_CONTENT[selectedTopic!] || HELP_CONTENT['default']).vocab.map((word, i) => (
                              <span key={i} className="px-3 py-1 bg-white/10 rounded-full text-white/70 text-xs border border-white/10">
                                {word}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex justify-center gap-4">
                  <button 
                    onClick={() => {
                      setTranscript('');
                      setTimeLeft(180);
                      setStep('topic');
                    }}
                    className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-bold rounded-2xl border border-white/10 transition-all"
                  >
                    Cancel
                  </button>
                  {transcript.length > 20 && !isRecording && (
                    <button 
                      onClick={handleFinish}
                      className="px-8 py-4 bg-gradient-to-r from-purple-500 to-orange-500 text-white font-bold rounded-2xl shadow-lg shadow-purple-500/20 hover:scale-105 transition-all"
                    >
                      Get Feedback
                    </button>
                  )}
                </div>
              </motion.div>
            )}

            {step === 'feedback' && (
              <motion.div 
                key="feedback"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="space-y-8"
              >
                {isLoadingFeedback ? (
                  <div className="flex flex-col items-center justify-center py-20 space-y-6">
                    <Loader2 className="w-12 h-12 text-purple-500 animate-spin" />
                    <p className="text-white/60 text-xl font-medium">Analyzing your creative flow...</p>
                  </div>
                ) : feedback && (
                  <div className="space-y-8">
                    <div className="text-center space-y-4">
                      <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 rounded-full border border-emerald-500/20 text-emerald-400 text-sm font-bold uppercase tracking-widest">
                        <Award className="w-4 h-4" />
                        Session Complete
                      </div>
                      <h3 className="text-4xl font-black text-white">Brilliant Effort!</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {[
                        { label: 'Fluency', score: feedback.fluency, color: 'from-blue-500 to-cyan-500' },
                        { label: 'Vocabulary', score: feedback.vocabulary, color: 'from-purple-500 to-pink-500' },
                        { label: 'Grammar', score: feedback.grammar, color: 'from-orange-500 to-yellow-500' }
                      ].map((stat) => (
                        <div key={stat.label} className="bg-white/5 border border-white/10 rounded-3xl p-6 text-center space-y-4">
                          <span className="text-white/40 text-xs font-bold uppercase tracking-widest">{stat.label}</span>
                          <div className={`text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br ${stat.color}`}>
                            {stat.score}%
                          </div>
                          <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${stat.score}%` }}
                              className={`h-full bg-gradient-to-r ${stat.color}`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 space-y-6">
                      <div className="space-y-2">
                        <h4 className="text-white font-bold flex items-center gap-2">
                          <Sparkles className="w-5 h-5 text-yellow-400" />
                          Teacher's Note
                        </h4>
                        <p className="text-white/70 leading-relaxed text-lg italic">
                          "{feedback.overall}"
                        </p>
                      </div>

                      <div className="space-y-4">
                        <h4 className="text-white font-bold">Suggestions for Next Time</h4>
                        <div className="grid grid-cols-1 gap-3">
                          {feedback.suggestions.map((s: string, i: number) => (
                            <div key={i} className="flex items-start gap-3 p-4 bg-white/5 rounded-2xl border border-white/5">
                              <div className="w-6 h-6 bg-purple-500/20 rounded-lg flex items-center justify-center text-purple-400 text-xs font-bold mt-0.5">
                                {i + 1}
                              </div>
                              <p className="text-white/60 text-sm">{s}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-center gap-4">
                      <button 
                        onClick={() => {
                          setTranscript('');
                          setTimeLeft(180);
                          setStep('topic');
                        }}
                        className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-bold rounded-2xl border border-white/10 transition-all flex items-center gap-2"
                      >
                        <RefreshCcw className="w-5 h-5" />
                        Practice Again
                      </button>
                      <button 
                        onClick={onClose}
                        className="px-8 py-4 bg-white text-black font-bold rounded-2xl hover:scale-105 transition-all"
                      >
                        Back to Dashboard
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
