import React, { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, HelpCircle, ChevronRight, ChevronDown, BookOpen, Pencil, BarChart3, Award, RotateCcw, Send, Check, ArrowLeft, Loader2, Star, AlertCircle, LogOut, User as UserIcon, Mail, Lock, Volume2, Play, Pause, Headphones, Book, Sparkles, Mic, Zap, RefreshCw } from 'lucide-react';
import { practiceData } from '../data/practiceData';
import { lessonsData } from '../data/lessonsData';
import { analyzePracticeWriting } from '../services/geminiService';
import { PracticeWritingFeedback, CourseLevel } from '../types';
import { auth, db, logAppEvent } from '../lib/firebase';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged, 
  updateProfile,
  sendPasswordResetEmail,
  User as FirebaseUser
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp, collection, addDoc, onSnapshot, query, where, orderBy, deleteDoc, getDocs, writeBatch, getDocFromServer } from 'firebase/firestore';
import SpeakingActivity from './SpeakingActivity';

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

const HighlightedText = ({ text, corrections }: { text: string, corrections: any[] }) => {
  if (!text) return null;

  let parts: { text: string, type?: string, explanation?: string }[] = [{ text }];

  // Sort corrections to handle overlapping or nested mistakes if possible
  // For simplicity, we'll just iterate. 
  // We filter out corrections that don't have a mistakePart or where mistakePart is empty
  const validCorrections = corrections.filter(c => c.mistakePart && c.mistakePart.trim().length > 0);

  validCorrections.forEach(c => {
    const mistake = c.mistakePart;
    const newParts: typeof parts = [];
    
    parts.forEach(part => {
      if (part.type) {
        newParts.push(part);
        return;
      }

      const index = part.text.indexOf(mistake);
      if (index !== -1) {
        if (index > 0) {
          newParts.push({ text: part.text.substring(0, index) });
        }
        newParts.push({ 
          text: mistake, 
          type: c.errorType,
          explanation: c.explanation 
        });
        if (index + mistake.length < part.text.length) {
          newParts.push({ text: part.text.substring(index + mistake.length) });
        }
      } else {
        newParts.push(part);
      }
    });
    parts = newParts;
  });

  const getErrorColor = (type: string) => {
    switch (type) {
      case 'Spelling': return 'bg-red-500/40 border-red-500/60 text-white border-b-2';
      case 'Grammar': return 'bg-amber-500/40 border-amber-500/60 text-white border-b-2';
      case 'Punctuation': return 'bg-blue-500/40 border-blue-500/60 text-white border-b-2';
      case 'Word Order': return 'bg-purple-500/40 border-purple-500/60 text-white border-b-2';
      case 'Vocabulary': return 'bg-emerald-500/40 border-emerald-500/60 text-white border-b-2';
      default: return 'bg-passion-500/40 border-passion-500/60 text-white border-b-2';
    }
  };

  return (
    <span className="leading-relaxed">
      {parts.map((part, i) => (
        part.type ? (
          <span 
            key={i} 
            className={`px-1 rounded-sm cursor-help transition-all hover:bg-opacity-40 ${getErrorColor(part.type)}`}
            title={`${part.type}: ${part.explanation}`}
          >
            {part.text}
          </span>
        ) : (
          <span key={i}>{part.text}</span>
        )
      ))}
    </span>
  );
};

interface PracticeViewProps {
  user?: any;
  userProfile?: any;
  isAuthLoading?: boolean;
  onBypass?: () => void;
  selectedLevel?: CourseLevel | null;
  onSwitchLevel?: () => void;
}

export default function PracticeView({ 
  user: propUser, 
  userProfile: propUserProfile, 
  isAuthLoading: propIsAuthLoading,
  onBypass,
  selectedLevel,
  onSwitchLevel
}: PracticeViewProps) {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [courseLevel, setCourseLevel] = useState<'ELPR 120' | 'ELPR 220'>('ELPR 120');
  const [classTime, setClassTime] = useState<string>('None');
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');
  const [isBypassed, setIsBypassed] = useState(false);
  const [isOffline, setIsOffline] = useState(false);
  const [showSpeakingActivity, setShowSpeakingActivity] = useState(false);

  // Sync with props
  useEffect(() => {
    if (!isBypassed) {
      setUser(propUser);
      setUserProfile(propUserProfile);
      setIsAuthLoading(propIsAuthLoading ?? true);
    }
  }, [propUser, propUserProfile, propIsAuthLoading, isBypassed]);

  useEffect(() => {
    if (selectedLevel) {
      setCourseLevel(selectedLevel);
    }
  }, [selectedLevel]);

  // Check connection
  useEffect(() => {
    const checkConnection = async () => {
      try {
        await getDocFromServer(doc(db, '_connection_test_', 'ping'));
        setIsOffline(false);
      } catch (error: any) {
        if (error.message.includes('offline') || error.message.includes('unavailable')) {
          setIsOffline(true);
        }
      }
    };
    checkConnection();
    const interval = setInterval(checkConnection, 30000);
    return () => clearInterval(interval);
  }, []);

  const [expandedUnit, setExpandedUnit] = useState<string | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [showFeedback, setShowFeedback] = useState<Record<string, boolean>>({});
  const [writingTasks, setWritingTasks] = useState<Record<string, string>>({});
  const [submittedWriting, setSubmittedWriting] = useState<Record<string, boolean>>({});
  const [writingFeedback, setWritingFeedback] = useState<Record<string, PracticeWritingFeedback>>({});
  const [isAnalyzing, setIsAnalyzing] = useState<Record<string, boolean>>({});
  const [isPlaying, setIsPlaying] = useState(false);
  const [matchingSelections, setMatchingSelections] = useState<Record<string, Record<string, string>>>({});
  const [isTeacherMode, setIsTeacherMode] = useState(false);
  const [showTeacherLogin, setShowTeacherLogin] = useState(false);
  const [teacherPasswordInput, setTeacherPasswordInput] = useState('');
  const [teacherLoginError, setTeacherLoginError] = useState('');
  const [practiceHistory, setPracticeHistory] = useState<any[]>([]);
  const [customExercises, setCustomExercises] = useState<any[]>([]);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Check for bypass URL parameter
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('bypass') === 'zahid') {
      handleBypass();
    }
    
    // Prime speech synthesis
    window.speechSynthesis.getVoices();
    
    // Cleanup speech on unmount
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  const speak = (text: string) => {
    if (!text) return;
    
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    
    // Small delay to ensure cancellation is processed by the browser
    setTimeout(() => {
      utteranceRef.current = new SpeechSynthesisUtterance(text);
      utteranceRef.current.lang = 'en-US';
      utteranceRef.current.rate = 0.9;
      utteranceRef.current.pitch = 1;
      utteranceRef.current.volume = 1;

      utteranceRef.current.onstart = () => {
        setIsPlaying(true);
      };
      
      utteranceRef.current.onend = () => {
        setIsPlaying(false);
        utteranceRef.current = null;
      };
      
      utteranceRef.current.onerror = (event) => {
        console.error('Speech synthesis error:', event);
        setIsPlaying(false);
        utteranceRef.current = null;
      };

      window.speechSynthesis.speak(utteranceRef.current);
    }, 100);
  };

  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
    setIsPlaying(false);
  };

  const handleMatchingChange = (exerciseId: string, leftItem: string, rightItem: string) => {
    setMatchingSelections(prev => ({
      ...prev,
      [exerciseId]: {
        ...(prev[exerciseId] || {}),
        [leftItem]: rightItem
      }
    }));

    // Update userAnswers with a string representation for history/stats
    const currentSelections = {
      ...(matchingSelections[exerciseId] || {}),
      [leftItem]: rightItem
    };
    const answerString = Object.entries(currentSelections)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([l, r]) => `${l}-${r}`)
      .join(', ');
    
    handleAnswerChange(exerciseId, answerString);
  };
    const handleBypass = () => {
      const mockUser = {
        uid: 'zahid-bypass-id',
        displayName: 'Zahid Malik (Bypass)',
        email: 'zahidmalik1972@gmail.com',
        role: 'admin',
        isMock: true
      };
     setUser(mockUser as any);
     setUserProfile(mockUser);
     setIsBypassed(true);
     setIsAuthLoading(false);
     if (onBypass) onBypass();
     logAppEvent('login_bypass', { user: 'zahid' });
   };

  // Listen to Practice History
  useEffect(() => {
    if (!user || isBypassed) {
      setPracticeHistory([]);
      return;
    }

    let q;
    if (userProfile?.role === 'admin') {
      // Admins see everything
      q = query(collection(db, 'practice_history'), orderBy('timestamp', 'desc'));
    } else {
      // Students see only their own
      q = query(
        collection(db, 'practice_history'), 
        where('uid', '==', user.uid),
        orderBy('timestamp', 'desc')
      );
    }

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const history = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        timestamp: (doc.data().timestamp as any)?.toDate?.()?.toISOString() || new Date().toISOString()
      }));
      setPracticeHistory(history);
    }, (error) => {
      if (!isBypassed) {
        console.error("Error listening to history:", error);
      }
    });

    return unsubscribe;
  }, [user, userProfile, isBypassed]);

  // Listen to Custom Exercises
  useEffect(() => {
    // Custom exercises are now public, so we can listen even if bypassed or not logged in
    const q = query(collection(db, 'custom_exercises'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const exercises = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setCustomExercises(exercises);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'custom_exercises');
    });

    return unsubscribe;
  }, []);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setIsAuthLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const newUser = userCredential.user;
      
      const nameToUse = displayName.trim() || email.split('@')[0];
      await updateProfile(newUser, { displayName: nameToUse });
      
      const profile = {
        uid: newUser.uid,
        displayName: nameToUse,
        email: newUser.email,
        role: email === 'zahidmalik1972@gmail.com' ? 'admin' : 'student',
        courseLevel: courseLevel,
        classTime: classTime,
        createdAt: serverTimestamp()
      };
      
      try {
        await setDoc(doc(db, 'users', newUser.uid), profile);
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `users/${newUser.uid}`);
      }
      setUserProfile(profile);
      logAppEvent('sign_up', { method: 'email', role: profile.role });
    } catch (err: any) {
      console.error("Signup error:", err);
      let message = err.message;
      if (err.code === 'auth/email-already-in-use') message = 'This email is already registered. Please login instead.';
      if (err.code === 'auth/invalid-email') message = 'Please enter a valid email address.';
      if (err.code === 'auth/weak-password') message = 'Password should be at least 6 characters.';
      setAuthError(message);
    } finally {
      setIsAuthLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');
    setIsAuthLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      logAppEvent('login', { method: 'email' });
    } catch (err: any) {
      console.error("Login error:", err);
      let message = err.message;
      if (err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') {
        message = 'Invalid email or password. Please try again.';
      }
      setAuthError(message);
    } finally {
      setIsAuthLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email) {
      setAuthError('Please enter your email address first.');
      return;
    }
    setAuthError('');
    setAuthSuccess('');
    try {
      await sendPasswordResetEmail(auth, email);
      setAuthSuccess('Password reset email sent! Please check your inbox.');
    } catch (err: any) {
      setAuthError(err.message);
    }
  };

  const handleLogout = async () => {
    if (isBypassed) {
      setIsBypassed(false);
      setUser(null);
      setUserProfile(null);
    } else {
      await signOut(auth);
    }
    setIsTeacherMode(false);
  };
  const [showCreateExercise, setShowCreateExercise] = useState(false);
  const [newExercise, setNewExercise] = useState({
    unitId: '',
    category: '',
    type: 'multiple-choice' as const,
    question: '',
    options: ['', '', ''],
    correctAnswer: '',
    explanation: ''
  });

  // Merge custom exercises into practiceData for the current session
  const allPracticeData = useMemo(() => {
    // Manually assign levels to the imported data
    const lessons = lessonsData.map(u => ({ ...u, level: 'ELPR 120' as CourseLevel }));
    const practices = practiceData.map(u => ({ ...u, level: 'ELPR 220' as CourseLevel }));
    
    let baseData = [...lessons, ...practices];
    
    // Filter by selectedLevel if provide
    if (selectedLevel) {
      baseData = baseData.filter(unit => unit.level === selectedLevel);
    }

    return baseData.map(unit => {
      const unitCustom = customExercises.filter(ex => ex.unitId === unit.id);
      return {
        ...unit,
        exercises: [...unit.exercises, ...unitCustom]
      };
    });
  }, [customExercises, selectedLevel]);

  const handleUnitToggle = (unitId: string) => {
    if (expandedUnit === unitId) {
      setExpandedUnit(null);
    } else {
      setExpandedUnit(unitId);
      setSelectedTopic(null);
    }
  };

  const handleWritingSubmit = async (unitId: string, topic: string, prompt: string) => {
    const key = `${unitId}-${topic}`;
    const text = writingTasks[key];
    if (!text || !user) return;

    setIsAnalyzing(prev => ({ ...prev, [key]: true }));
    try {
      const feedback = await analyzePracticeWriting(text, topic, prompt);
      setWritingFeedback(prev => ({ ...prev, [key]: feedback }));
      setSubmittedWriting(prev => ({ ...prev, [key]: true }));

      // Save to Firestore (only if not bypassed)
      if (user && !user.uid.includes('bypass')) {
        try {
          await addDoc(collection(db, 'practice_history'), {
            uid: user.uid,
            studentName: userProfile?.displayName || user?.displayName || 'Anonymous',
            unitId,
            topic,
            type: 'writing',
            content: text,
            score: feedback.overallScore,
            timestamp: serverTimestamp()
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, 'practice_history');
        }
      }
      
      logAppEvent('submit_writing', {
        unit_id: unitId,
        topic: topic,
        score: feedback.overallScore
      });
    } catch (error) {
      console.error("Error analyzing writing:", error);
    } finally {
      setIsAnalyzing(prev => ({ ...prev, [key]: false }));
    }
  };

  const handleTeacherLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (userProfile?.role === 'admin') {
      setIsTeacherMode(true);
      setShowTeacherLogin(false);
      setTeacherLoginError('');
    } else {
      setTeacherLoginError('Access denied. Only administrators can access the Teacher Dashboard.');
    }
  };

  const resetAllData = async () => {
    if (confirm('Are you sure you want to reset all student practice data? This cannot be undone.')) {
      try {
        const q = query(collection(db, 'practice_history'));
        const snapshot = await getDocs(q);
        const batch = writeBatch(db);
        snapshot.docs.forEach(doc => {
          batch.delete(doc.ref);
        });
        await batch.commit();
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, 'practice_history');
      }
    }
  };

  const handleCreateExercise = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    try {
      const exercise = {
        ...newExercise,
        options: newExercise.type === 'multiple-choice' ? newExercise.options.filter(o => o.trim()) : undefined,
        createdBy: user.uid,
        createdAt: serverTimestamp()
      };
      
      try {
        await addDoc(collection(db, 'custom_exercises'), exercise);
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, 'custom_exercises');
      }
      setShowCreateExercise(false);
      setNewExercise({
        unitId: practiceData[0].id,
        category: '',
        type: 'multiple-choice',
        question: '',
        options: ['', '', ''],
        correctAnswer: '',
        explanation: ''
      });
    } catch (error) {
      console.error("Error creating exercise:", error);
    }
  };

  const handleTopicSelect = (topic: string) => {
    setSelectedTopic(topic);
    logAppEvent('select_topic', { topic });
  };

  const handleAnswerChange = (id: string, value: string) => {
    setUserAnswers(prev => ({ ...prev, [id]: value }));
  };

  const checkAnswer = async (id: string) => {
    setShowFeedback(prev => ({ ...prev, [id]: true }));
    
    // Save to history if correct
    const exercise = allPracticeData.flatMap(u => u.exercises).find(ex => ex.id === id);
    const unit = allPracticeData.find(u => u.exercises.some(ex => ex.id === id));
    const isCorrect = userAnswers[id]?.toLowerCase().trim().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"") === exercise?.correctAnswer.toLowerCase().trim().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"");
    
    if (isCorrect && exercise && unit && user) {
      // Save to history if correct (only if not bypassed)
      if (!user.uid.includes('bypass')) {
        try {
          await addDoc(collection(db, 'practice_history'), {
            uid: user.uid,
            studentName: userProfile?.displayName || user?.displayName || 'Anonymous',
            unitId: unit.id,
            topic: exercise.category,
            type: 'exercise',
            exerciseId: id,
            timestamp: serverTimestamp()
          });
          
          logAppEvent('complete_exercise', {
            unit_id: unit.id,
            category: exercise.category,
            exercise_id: id
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, 'practice_history');
        }
      }
    }
  };

  const resetAnswer = (id: string) => {
    setShowFeedback(prev => ({ ...prev, [id]: false }));
    setMatchingSelections(prev => {
      const newState = { ...prev };
      delete newState[id];
      return newState;
    });
  };

  const stats = useMemo(() => {
    const unitStats: Record<string, { total: number; correct: number }> = {};
    const categoryStats: Record<string, { total: number; correct: number }> = {};
    let totalItems = 0;
    let totalCorrect = 0;

    allPracticeData.forEach(unit => {
      unitStats[unit.id] = { total: unit.exercises.length, correct: 0 };
      unit.exercises.forEach(ex => {
        totalItems++;

        if (showFeedback[ex.id]) {
          if (!categoryStats[ex.category]) categoryStats[ex.category] = { total: 0, correct: 0 };
          categoryStats[ex.category].total++;

          const isCorrect = userAnswers[ex.id]?.toLowerCase().trim().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"") === ex.correctAnswer.toLowerCase().trim().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"");
          if (isCorrect) {
            unitStats[unit.id].correct++;
            categoryStats[ex.category].correct++;
            totalCorrect++;
          }
        }
      });
    });

    return { unitStats, categoryStats, totalItems, totalCorrect };
  }, [userAnswers, showFeedback, allPracticeData]);

  const courseProgress = stats.totalItems > 0 ? Math.round((stats.totalCorrect / stats.totalItems) * 100) : 0;

  const strengths = Object.entries(stats.categoryStats as Record<string, { total: number; correct: number }>)
    .filter(([, s]) => s.total >= 3 && s.correct / s.total >= 0.7)
    .map(([name]) => name);

  const weaknesses = Object.entries(stats.categoryStats as Record<string, { total: number; correct: number }>)
    .filter(([, s]) => s.total >= 3 && s.correct / s.total < 0.5)
    .map(([name]) => name);

  if (isAuthLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-brand-600 animate-spin" />
      </div>
    );
  }

  if (!user && !isBypassed) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-brand-50 via-white to-brand-100 relative overflow-hidden">
        {/* Animated Background Orbs */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-passion-500/10 blur-[120px] rounded-full animate-pulse-soft" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-creativity-500/10 blur-[120px] rounded-full animate-pulse-soft" style={{ animationDelay: '2s' }} />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card rounded-[2.5rem] p-8 md:p-12 shadow-2xl max-w-md w-full relative z-10 border border-white/50"
        >
          <div className="text-center mb-10">
            <motion.div 
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 5 }}
              className="passion-gradient w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-passion-500/20"
            >
              <Sparkles className="w-10 h-10 text-white" />
            </motion.div>
            <h2 className="text-4xl font-black text-gray-900 tracking-tight mb-3">
              {authMode === 'login' ? 'Welcome Back' : 'Join the Flow'}
            </h2>
            <p className="text-gray-500 font-medium">
              {authMode === 'login' 
                ? 'Ignite your learning journey today.' 
                : 'Start your creative writing path.'}
            </p>
          </div>

          {isOffline && (
            <div className="mb-6 p-4 bg-amber-50 border border-amber-100 rounded-2xl flex items-center gap-3 text-amber-700">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <p className="text-xs font-bold uppercase tracking-wider">System Offline: Check your connection</p>
            </div>
          )}

          {user && !userProfile && !isAuthLoading && (
            <div className="mb-6 p-4 bg-passion-50 border border-passion-100 rounded-2xl space-y-2">
              <div className="flex items-center gap-3 text-passion-700">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <p className="text-xs font-bold uppercase tracking-wider">Profile Missing</p>
              </div>
              <p className="text-xs text-passion-600">Your account exists but your profile was not found. Please complete your registration.</p>
              <button 
                onClick={() => setAuthMode('signup')}
                className="text-[10px] font-black text-passion-700 underline uppercase tracking-widest"
              >
                Complete Registration
              </button>
            </div>
          )}

          <form onSubmit={authMode === 'login' ? handleLogin : handleSignUp} className="space-y-5">
            {authMode === 'signup' && (
              <>
                <div>
                  <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-widest ml-1">Full Name</label>
                  <div className="relative group">
                    <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-passion-500 transition-colors" />
                    <input
                      type="text"
                      required
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="John Doe"
                      className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-100 focus:border-passion-500 outline-none bg-white/50 transition-all shadow-sm focus:shadow-md"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-widest ml-1">Course Level</label>
                  <select
                    value={courseLevel}
                    onChange={(e) => setCourseLevel(e.target.value as any)}
                    className="w-full px-4 py-4 rounded-2xl border border-gray-100 focus:border-passion-500 outline-none bg-white/50 transition-all shadow-sm focus:shadow-md font-medium text-gray-700 appearance-none"
                  >
                    <option value="ELPR 120">ELPR 120 – Elementary English</option>
                    <option value="ELPR 220">ELPR 220 – Academic Writing</option>
                  </select>
                </div>

                {courseLevel === 'ELPR 220' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-widest ml-1">Class Time Slot</label>
                    <select
                      value={classTime}
                      onChange={(e) => setClassTime(e.target.value)}
                      className="w-full px-4 py-4 rounded-2xl border border-gray-100 focus:border-passion-500 outline-none bg-white/50 transition-all shadow-sm focus:shadow-md font-medium text-gray-700 appearance-none"
                    >
                      <option value="None">Select Time Slot</option>
                      <option value="11:00 AM – 12:20 PM">11:00 AM – 12:20 PM</option>
                      <option value="1:00 – 2:20 PM">1:00 – 2:20 PM</option>
                      <option value="2:30 – 3:50 PM">2:30 – 3:50 PM</option>
                    </select>
                  </motion.div>
                )}
              </>
            )}

            <div>
              <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-passion-500 transition-colors" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-100 focus:border-passion-500 outline-none bg-white/50 transition-all shadow-sm focus:shadow-md"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2 ml-1">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest">Password</label>
                {authMode === 'login' && (
                  <button 
                    type="button"
                    onClick={handleForgotPassword}
                    className="text-[10px] font-bold text-passion-500 hover:text-passion-600 uppercase tracking-widest"
                  >
                    Forgot?
                  </button>
                )}
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-passion-500 transition-colors" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-100 focus:border-passion-500 outline-none bg-white/50 transition-all shadow-sm focus:shadow-md"
                />
              </div>
            </div>

            {authError && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-red-50 text-red-600 p-4 rounded-2xl text-xs font-bold flex items-center gap-3 border border-red-100"
              >
                <AlertCircle className="w-5 h-5 shrink-0" />
                {authError}
              </motion.div>
            )}

            {authSuccess && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-green-50 text-green-600 p-4 rounded-2xl text-xs font-bold flex items-center gap-3 border border-green-100"
              >
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                {authSuccess}
              </motion.div>
            )}

            <button
              type="submit"
              disabled={isAuthLoading}
              className="w-full passion-gradient hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 text-white font-black py-5 rounded-2xl shadow-xl shadow-passion-500/20 transition-all flex items-center justify-center gap-3 mt-6 uppercase tracking-widest text-sm"
            >
              {isAuthLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : (authMode === 'login' ? 'Sign In' : 'Create Account')}
            </button>

            <div className="text-center mt-8 pt-6 border-t border-gray-50">
              <p className="text-sm text-gray-400 mb-4 font-medium">
                {authMode === 'login' ? "Don't have an account yet?" : "Already have an account?"}
              </p>
              <button
                type="button"
                onClick={() => {
                  setAuthMode(authMode === 'login' ? 'signup' : 'login');
                  setAuthError('');
                  setAuthSuccess('');
                }}
                className="w-full py-4 px-6 rounded-2xl border-2 border-passion-100 text-passion-600 font-black hover:bg-passion-50 transition-all uppercase tracking-widest text-xs flex items-center justify-center gap-2"
              >
                {authMode === 'login' ? (
                  <>
                    <UserIcon className="w-4 h-4" />
                    Create Student Account
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    Back to Sign In
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="space-y-12 pb-20 max-w-7xl mx-auto px-4">
      {/* Bypass Warning */}
      {isBypassed && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-energy-500/10 border border-energy-500/20 p-4 rounded-[1.5rem] flex items-center gap-4 text-energy-600 text-xs font-bold uppercase tracking-widest backdrop-blur-sm"
        >
          <Zap className="w-5 h-5 shrink-0" />
          <span><strong>Bypass Mode Active:</strong> You are accessing as Zahid. Progress will not be saved.</span>
        </motion.div>
      )}

      {/* Header / Nav */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex items-center gap-4">
          <div className="passion-gradient text-white p-3.5 rounded-2xl shadow-lg shadow-passion-500/20">
            <UserIcon className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Logged in as</p>
            <p className="text-lg font-black text-gray-900 tracking-tight">{userProfile?.displayName || user?.displayName}</p>
          </div>
          <button
            onClick={handleLogout}
            className="ml-4 p-2 text-gray-400 hover:text-passion-500 hover:bg-passion-50 rounded-xl transition-all"
            title="Sign Out"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
        {userProfile?.role === 'admin' && (
          <button
            onClick={() => isTeacherMode ? setIsTeacherMode(false) : setShowTeacherLogin(true)}
            className={`flex items-center gap-3 px-6 py-3 rounded-2xl text-sm font-black transition-all uppercase tracking-widest ${
              isTeacherMode 
                ? 'creative-gradient text-white shadow-lg shadow-creativity-500/20' 
                : 'bg-white text-gray-500 border border-gray-100 hover:border-passion-500 hover:text-passion-500 shadow-sm'
            }`}
          >
            <BarChart3 className="w-5 h-5" />
            {isTeacherMode ? 'Exit Teacher Mode' : 'Teacher Dashboard'}
          </button>
        )}
      </div>

      {/* Teacher Login Modal */}
      <AnimatePresence>
        {showTeacherLogin && (
          <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="glass-card rounded-[2.5rem] p-10 shadow-2xl max-w-sm w-full border border-white/50"
            >
              <div className="w-16 h-16 creative-gradient rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-creativity-500/20">
                <Lock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-3 tracking-tight">Teacher Access</h3>
              <p className="text-gray-500 font-medium mb-8">You must have administrative privileges to access the audit dashboard.</p>
              <form onSubmit={handleTeacherLogin} className="space-y-6">
                {teacherLoginError && (
                  <div className="bg-passion-50 text-passion-600 p-4 rounded-2xl text-xs font-bold flex items-center gap-3 border border-passion-100">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    {teacherLoginError}
                  </div>
                )}
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setShowTeacherLogin(false)}
                    className="flex-1 px-6 py-4 rounded-2xl border border-gray-100 text-gray-500 font-black text-xs uppercase tracking-widest hover:bg-gray-50 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-6 py-4 rounded-2xl passion-gradient text-white font-black text-xs uppercase tracking-widest shadow-lg shadow-passion-500/20 hover:scale-105 transition-all"
                  >
                    Enter
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Teacher Panel */}
      <AnimatePresence>
        {isTeacherMode && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="glass-card rounded-[2.5rem] p-10 border border-gray-100 space-y-10 shadow-xl shadow-gray-200/50"
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 creative-gradient rounded-2xl flex items-center justify-center shadow-lg shadow-creativity-500/20">
                  <BarChart3 className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-3xl font-black text-gray-900 tracking-tight">Teacher Dashboard</h3>
                  <p className="text-gray-500 font-medium">Monitor student progress and manage creative exercises.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={() => setShowCreateExercise(true)}
                  className="flex items-center gap-3 px-6 py-3.5 creative-gradient text-white rounded-2xl text-xs font-black shadow-lg shadow-creativity-500/20 uppercase tracking-widest hover:scale-105 transition-all"
                >
                  <Pencil className="w-4 h-4" />
                  Create Exercise
                </button>
                <button
                  onClick={resetAllData}
                  className="flex items-center gap-3 px-6 py-3.5 bg-passion-50 text-passion-600 border border-passion-100 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-passion-100 transition-all"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset All Data
                </button>
              </div>
            </div>

            {/* Student Progress Table */}
            <div className="bg-white rounded-[2rem] border border-gray-100 overflow-hidden shadow-inner">
              <div className="p-6 bg-gray-50/50 border-b border-gray-100 flex items-center justify-between">
                <h4 className="font-black text-gray-400 text-[10px] uppercase tracking-[0.2em]">Recent Student Activity</h4>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[10px] font-black text-green-600 uppercase tracking-widest">Live Feed</span>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-gray-50/30 text-gray-400 font-black uppercase tracking-widest text-[10px] border-b border-gray-100">
                      <th className="px-8 py-5">Student</th>
                      <th className="px-8 py-5">Unit/Topic</th>
                      <th className="px-8 py-5">Type</th>
                      <th className="px-8 py-5">Result/Score</th>
                      <th className="px-8 py-5">Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {practiceHistory.length > 0 ? [...practiceHistory].reverse().map((entry, i) => (
                      <tr key={i} className="hover:bg-gray-50/50 transition-colors group">
                        <td className="px-8 py-6">
                          <div className="font-black text-gray-900 group-hover:text-passion-600 transition-colors">{entry.studentName}</div>
                        </td>
                        <td className="px-8 py-6">
                          <div className="font-black text-gray-700">Unit {entry.unitId.replace('u', '')}</div>
                          <div className="text-xs font-medium text-gray-400 mt-0.5">{entry.topic}</div>
                        </td>
                        <td className="px-8 py-6">
                          <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                            entry.type === 'writing' ? 'bg-creativity-500/10 text-creativity-600' : 'bg-flow-500/10 text-flow-600'
                          }`}>
                            {entry.type}
                          </span>
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-2">
                            <span className="font-black text-gray-900 text-lg">
                              {entry.type === 'writing' ? entry.score : '100'}
                            </span>
                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">/100</span>
                          </div>
                        </td>
                        <td className="px-8 py-6 text-gray-400 text-[10px] font-black uppercase tracking-widest">
                          {new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan={5} className="px-8 py-16 text-center">
                          <div className="flex flex-col items-center gap-4">
                            <History className="w-12 h-12 text-gray-200" />
                            <p className="text-gray-400 font-black text-xs uppercase tracking-widest">No activity recorded yet.</p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Create Exercise Modal */}
      <AnimatePresence>
        {showCreateExercise && (
          <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 40 }}
              className="glass-card rounded-[3rem] p-10 shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/50"
            >
              <div className="flex justify-between items-center mb-10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 creative-gradient rounded-xl flex items-center justify-center shadow-lg shadow-creativity-500/20">
                    <Pencil className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-3xl font-black text-gray-900 tracking-tight">Create Exercise</h3>
                </div>
                <button onClick={() => setShowCreateExercise(false)} className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:text-passion-500 transition-colors">
                  <XCircle className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleCreateExercise} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3 ml-1">Target Unit</label>
                    <select
                      value={newExercise.unitId}
                      onChange={(e) => setNewExercise({ ...newExercise, unitId: e.target.value })}
                      className="w-full px-6 py-4 rounded-2xl border-2 border-gray-100 focus:border-passion-500 outline-none bg-gray-50/50 font-bold transition-all shadow-inner"
                    >
                      {practiceData.map(u => <option key={u.id} value={u.id}>{u.title}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3 ml-1">Category/Topic</label>
                    <input
                      type="text"
                      required
                      value={newExercise.category}
                      onChange={(e) => setNewExercise({ ...newExercise, category: e.target.value })}
                      placeholder="e.g., Complex Sentences"
                      className="w-full px-6 py-4 rounded-2xl border-2 border-gray-100 focus:border-passion-500 outline-none bg-gray-50/50 font-bold transition-all shadow-inner"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3 ml-1">Question</label>
                  <textarea
                    required
                    value={newExercise.question}
                    onChange={(e) => setNewExercise({ ...newExercise, question: e.target.value })}
                    placeholder="Enter the exercise question..."
                    className="w-full h-32 px-6 py-4 rounded-2xl border-2 border-gray-100 focus:border-passion-500 outline-none bg-gray-50/50 font-bold transition-all shadow-inner resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3 ml-1">Exercise Type</label>
                    <div className="flex gap-3 bg-gray-100 p-1.5 rounded-2xl shadow-inner">
                      <button
                        type="button"
                        onClick={() => setNewExercise({ ...newExercise, type: 'multiple-choice' })}
                        className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                          newExercise.type === 'multiple-choice' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-400 hover:text-gray-600'
                        }`}
                      >
                        Multiple Choice
                      </button>
                      <button
                        type="button"
                        onClick={() => setNewExercise({ ...newExercise, type: 'text' })}
                        className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                          newExercise.type === 'text' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-400 hover:text-gray-600'
                        }`}
                      >
                        Text Input
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3 ml-1">Correct Answer</label>
                    <input
                      type="text"
                      required
                      value={newExercise.correctAnswer}
                      onChange={(e) => setNewExercise({ ...newExercise, correctAnswer: e.target.value })}
                      placeholder="Enter the exact correct answer"
                      className="w-full px-6 py-4 rounded-2xl border-2 border-gray-100 focus:border-passion-500 outline-none bg-gray-50/50 font-bold transition-all shadow-inner"
                    />
                  </div>
                </div>

                {newExercise.type === 'multiple-choice' && (
                  <div className="space-y-4">
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3 ml-1">Options (Including Correct Answer)</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {newExercise.options.map((opt, i) => (
                        <input
                          key={i}
                          type="text"
                          required
                          value={opt}
                          onChange={(e) => {
                            const opts = [...newExercise.options];
                            opts[i] = e.target.value;
                            setNewExercise({ ...newExercise, options: opts });
                          }}
                          placeholder={`Option ${i + 1}`}
                          className="w-full px-6 py-3 rounded-xl border border-gray-100 focus:border-passion-500 outline-none bg-white font-medium transition-all shadow-sm"
                        />
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3 ml-1">Pedagogical Explanation</label>
                  <textarea
                    required
                    value={newExercise.explanation}
                    onChange={(e) => setNewExercise({ ...newExercise, explanation: e.target.value })}
                    placeholder="Explain why the answer is correct..."
                    className="w-full h-32 px-6 py-4 rounded-2xl border-2 border-gray-100 focus:border-passion-500 outline-none bg-gray-50/50 font-bold transition-all shadow-inner resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-5 creative-gradient text-white rounded-2xl font-black shadow-xl shadow-creativity-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all uppercase tracking-widest text-sm"
                >
                  Save Exercise
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Course Progress Header */}
      <div className="passion-gradient text-white rounded-[2.5rem] p-10 shadow-2xl shadow-passion-500/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20" />
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-white/20 backdrop-blur-md p-2 rounded-xl">
                <Award className="w-6 h-6 text-white" />
              </div>
              <span className="text-white/80 font-black uppercase tracking-[0.2em] text-[10px]">
                {userProfile?.role === 'admin' ? 'Educator Mode' : `Student: ${userProfile?.displayName || 'Student'}`}
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black mb-3 tracking-tight">Your Creative Flow</h2>
            <p className="text-white/70 text-lg font-medium">
              {selectedLevel || 'General English'} – {selectedLevel === 'ELPR 220' ? 'Academic Writing & Expression' : 'Four Skills & Grammar'}
            </p>
          </div>
          <div className="flex flex-col items-end gap-4">
            <div className="text-right">
              <div className="text-6xl font-black mb-1 tracking-tighter">{courseProgress}%</div>
              <div className="text-[10px] uppercase tracking-[0.3em] font-black text-white/60">Overall Mastery</div>
            </div>
            {onSwitchLevel && (
              <button 
                onClick={onSwitchLevel}
                className="px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-xl text-[10px] font-black uppercase tracking-widest text-white transition-all flex items-center gap-2"
              >
                <RefreshCw className="w-3 h-3" />
                Change Level
              </button>
            )}
          </div>
        </div>
        <div className="mt-10 h-4 w-full bg-black/10 rounded-full overflow-hidden backdrop-blur-sm">
          <motion.div 
            className="h-full bg-white shadow-[0_0_20px_rgba(255,255,255,0.5)]"
            initial={{ width: 0 }}
            animate={{ width: `${courseProgress}%` }}
            transition={{ duration: 1.5, ease: "circOut" }}
          />
        </div>
      </div>

      {/* Units */}
      <div className="space-y-4">
        {allPracticeData.map((unit) => {
          const totalExercises = stats.unitStats[unit.id].total;
          const unitProgress = totalExercises > 0 
            ? Math.round((stats.unitStats[unit.id].correct / totalExercises) * 100)
            : 0;
          const topics = Array.from(new Set([
            ...unit.exercises.map(ex => ex.category),
            ...Object.keys(unit.topicExplanations || {})
          ])) as string[];
          
          return (
            <div key={unit.id} className="glass-card rounded-[2.5rem] border border-gray-100 overflow-hidden shadow-xl shadow-gray-200/50 mb-6 group">
              <button
                onClick={() => handleUnitToggle(unit.id)}
                className="w-full flex items-center justify-between p-8 hover:bg-gray-50/50 transition-all text-left"
              >
                <div className="flex items-center gap-6 flex-1">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-110 ${
                    unitProgress === 100 ? 'bg-green-500 text-white shadow-green-500/20' : 'passion-gradient text-white shadow-passion-500/20'
                  }`}>
                    {unitProgress === 100 ? <Check className="w-8 h-8" /> : <BookOpen className="w-8 h-8" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-3">
                      <div className="flex items-center gap-3">
                        <h3 className="text-2xl font-black text-gray-900 tracking-tight">{unit.title}</h3>
                        <div className="flex gap-2">
                          {unit.lessonContent?.type === 'listening' && (
                            <span className="px-3 py-1 bg-flow-500/10 text-flow-600 text-[10px] font-black rounded-full flex items-center gap-1 uppercase tracking-widest">
                              <Headphones className="w-3 h-3" /> Listening
                            </span>
                          )}
                          {unit.lessonContent?.type === 'reading' && (
                            <span className="px-3 py-1 bg-creativity-500/10 text-creativity-600 text-[10px] font-black rounded-full flex items-center gap-1 uppercase tracking-widest">
                              <BookOpen className="w-3 h-3" /> Reading
                            </span>
                          )}
                          {unit.id === 'u7' && (
                            <span className="px-3 py-1 bg-energy-500 text-white text-[10px] font-black rounded-full animate-pulse uppercase tracking-widest">New</span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-black text-gray-900">{unitProgress}</span>
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">%</span>
                      </div>
                    </div>
                    <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden shadow-inner">
                      <motion.div 
                        className={`h-full ${unitProgress === 100 ? 'bg-green-500' : 'passion-gradient'}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${unitProgress}%` }}
                        transition={{ duration: 1, ease: "circOut" }}
                      />
                    </div>
                  </div>
                </div>
                <div className="ml-6">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${expandedUnit === unit.id ? 'bg-gray-900 text-white rotate-180' : 'bg-gray-50 text-gray-400 group-hover:bg-passion-50 group-hover:text-passion-500'}`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </div>
              </button>

              <AnimatePresence>
                {expandedUnit === unit.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-10 pt-0 border-t border-gray-100 bg-gray-50/20">
                      {!selectedTopic ? (
                        <div className="py-16 space-y-12">
                          <div className="text-center mb-12">
                            <h4 className="text-4xl font-black text-gray-900 mb-4 tracking-tight">Select a Creative Path</h4>
                            <p className="text-gray-500 font-medium text-lg">Each topic includes 15 practice items and a writing task.</p>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            {topics.map(topic => {
                              const topicExercises = unit.exercises.filter(ex => ex.category === topic);
                              const topicCorrect = topicExercises.filter(ex => showFeedback[ex.id] && userAnswers[ex.id]?.toLowerCase().trim().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"") === ex.correctAnswer.toLowerCase().trim().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"")).length;
                              const topicProgress = Math.round((topicCorrect / topicExercises.length) * 100);

                              return (
                                <button
                                  key={topic}
                                  onClick={() => handleTopicSelect(topic)}
                                  className="p-10 bg-white rounded-[2.5rem] border border-gray-100 hover:border-passion-500 hover:shadow-2xl hover:shadow-passion-500/10 transition-all text-left group relative overflow-hidden"
                                >
                                  <div className="absolute top-0 right-0 w-32 h-32 bg-passion-500/5 rounded-full -mr-12 -mt-12 group-hover:scale-110 transition-transform" />
                                  <div className="flex justify-between items-start mb-8 relative z-10">
                                    <h5 className="text-2xl font-black text-gray-900 group-hover:text-passion-600 tracking-tight leading-tight">{topic}</h5>
                                    <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center group-hover:passion-gradient group-hover:text-white transition-all shadow-sm group-hover:shadow-lg group-hover:shadow-passion-500/20">
                                      <ChevronRight className="w-6 h-6" />
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-6 relative z-10">
                                    <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden shadow-inner">
                                      <div className="h-full passion-gradient" style={{ width: `${topicProgress}%` }} />
                                    </div>
                                    <div className="flex items-center gap-1">
                                      <span className="text-lg font-black text-gray-900">{topicProgress}</span>
                                      <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">%</span>
                                    </div>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ) : (
                        <div className="py-12 space-y-16">
                          <button
                            onClick={() => setSelectedTopic(null)}
                            className="flex items-center gap-2 text-gray-400 hover:text-passion-500 font-black text-xs transition-all uppercase tracking-widest"
                          >
                            <ArrowLeft className="w-5 h-5" />
                            Back to Paths
                          </button>

                          <div className="mb-12">
                            <h4 className="text-4xl font-black text-gray-900 tracking-tight mb-3">{selectedTopic}</h4>
                            <p className="text-gray-500 font-medium text-lg">Master the 15 practice items below to achieve flow.</p>
                          </div>

                          {unit.topicExplanations?.[selectedTopic] && (
                            <motion.div
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="glass-card rounded-[2.5rem] border border-gray-100 p-10 shadow-xl shadow-gray-200/50 mb-16 relative overflow-hidden"
                            >
                              <div className="absolute top-0 right-0 w-64 h-64 bg-creativity-500/5 rounded-full -mr-20 -mt-20" />
                              <div className="flex items-center gap-4 mb-8 relative z-10">
                                <div className="p-3 creative-gradient text-white rounded-2xl shadow-lg shadow-creativity-500/20">
                                  <BookOpen className="w-7 h-7" />
                                </div>
                                <h5 className="text-2xl font-black text-gray-900 tracking-tight">
                                  {unit.topicExplanations[selectedTopic].title}
                                </h5>
                              </div>
                              <div 
                                className="prose prose-brand max-w-none text-gray-700 font-medium text-lg leading-relaxed relative z-10"
                                dangerouslySetInnerHTML={{ __html: unit.topicExplanations[selectedTopic].content }}
                              />
                            </motion.div>
                          )}

                          {unit.lessonContent && (
                            <motion.div
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="space-y-10"
                            >
                              {/* Pre-Lesson Activities */}
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="bg-passion-500/5 rounded-[2rem] p-8 border border-passion-500/10">
                                  <h5 className="text-[10px] font-black text-passion-600 uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
                                    <Star className="w-5 h-5" />
                                    Warm-up Questions
                                  </h5>
                                  <ul className="space-y-4">
                                    {unit.lessonContent.warmUp.map((q, i) => (
                                      <li key={i} className="text-gray-700 font-medium flex gap-4">
                                        <span className="text-passion-500 font-black">{i + 1}.</span>
                                        {q}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                                <div className="bg-creativity-500/5 rounded-[2rem] p-8 border border-creativity-500/10">
                                  <h5 className="text-[10px] font-black text-creativity-600 uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
                                    <Book className="w-5 h-5" />
                                    Key Vocabulary
                                  </h5>
                                  <div className="space-y-4">
                                    {unit.lessonContent.vocabulary.map((v, i) => (
                                      <div key={i} className="text-gray-700">
                                        <span className="font-black text-gray-900">{v.word}:</span>
                                        <span className="text-gray-600 ml-3 font-medium">{v.definition}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>

                              {/* Main Content */}
                              <div className="bg-white rounded-[2.5rem] border border-gray-100 p-10 shadow-xl shadow-gray-200/50 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-8">
                                  {unit.lessonContent.type === 'listening' ? (
                                    <Headphones className="w-24 h-24 text-gray-100 opacity-20 group-hover:scale-110 transition-transform" />
                                  ) : (
                                    <BookOpen className="w-24 h-24 text-gray-100 opacity-20 group-hover:scale-110 transition-transform" />
                                  )}
                                </div>
                                
                                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-10 relative z-10">
                                  <h5 className="text-2xl font-black text-gray-900 tracking-tight">
                                    {unit.lessonContent.type === 'listening' ? 'Listening Passage' : 'Reading Passage'}
                                  </h5>
                                  {unit.lessonContent.type === 'listening' && (
                                    <button
                                      onClick={() => isPlaying ? stopSpeaking() : speak(unit.lessonContent!.passage)}
                                      className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-black transition-all shadow-xl uppercase tracking-widest text-sm ${
                                        isPlaying 
                                          ? 'bg-passion-500 text-white shadow-passion-500/20' 
                                          : 'energy-gradient text-white shadow-energy-500/20 hover:scale-[1.05]'
                                      }`}
                                    >
                                      {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                                      {isPlaying ? 'Stop' : 'Play Audio'}
                                    </button>
                                  )}
                                </div>

                                <div className="prose prose-brand max-w-none relative z-10">
                                  <p className="text-xl leading-relaxed text-gray-800 font-medium bg-gray-50/50 p-10 rounded-[2rem] border border-gray-100 italic">
                                    {unit.lessonContent.passage}
                                  </p>
                                </div>
                              </div>
                            </motion.div>
                          )}

                          {unit.exercises
                            .filter(ex => ex.category === selectedTopic)
                            .map((ex, idx) => {
                              const isCorrect = userAnswers[ex.id]?.toLowerCase().trim().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"") === ex.correctAnswer.toLowerCase().trim().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"");
                              return (
                                <div key={ex.id} className="space-y-10 pt-20 border-t border-gray-100 first:border-t-0 first:pt-4 group/ex">
                                  {ex.passage && (
                                    <div 
                                      className="mb-12 p-12 bg-white rounded-[3rem] border-4 border-gray-50 shadow-2xl shadow-gray-200/50 prose prose-lg max-w-none font-serif leading-relaxed text-gray-800"
                                      dangerouslySetInnerHTML={{ __html: ex.passage }}
                                    />
                                  )}

                                  <div className="flex items-start gap-8">
                                    <span className="flex-shrink-0 w-14 h-14 passion-gradient text-white rounded-2xl flex items-center justify-center text-xl font-black shadow-lg shadow-passion-500/20 group-hover/ex:scale-110 transition-transform">
                                      {idx + 1}
                                    </span>
                                    <div className="flex-1">
                                      <p className="text-3xl text-gray-900 font-black tracking-tight leading-tight group-hover/ex:text-passion-600 transition-colors">{ex.question}</p>
                                    </div>
                                  </div>

                                  <div className="ml-22 space-y-8">
                                    {ex.type === 'multiple-choice' ? (
                                      <div className="grid grid-cols-1 gap-4">
                                        {ex.options?.map((option) => (
                                          <button
                                            key={option}
                                            disabled={showFeedback[ex.id] && isCorrect}
                                            onClick={() => handleAnswerChange(ex.id, option)}
                                            className={`p-8 rounded-[2rem] border-2 text-left transition-all text-lg font-bold shadow-sm ${
                                              userAnswers[ex.id] === option
                                                ? showFeedback[ex.id]
                                                  ? option === ex.correctAnswer ? 'bg-green-600 border-green-600 text-white shadow-xl shadow-green-500/20' : 'bg-passion-500 border-passion-500 text-white shadow-xl shadow-passion-500/20'
                                                  : 'border-passion-500 bg-passion-500 text-white shadow-2xl shadow-passion-500/20 scale-[1.02]'
                                                : 'border-gray-100 bg-white text-gray-600 hover:border-passion-500 hover:text-passion-500 hover:bg-passion-50/30'
                                            }`}
                                          >
                                            {option}
                                          </button>
                                        ))}
                                      </div>
                                    ) : ex.type === 'matching' ? (
                                      <div className="space-y-6">
                                        {ex.matchingPairs?.map((pair, pIdx) => (
                                          <div key={pIdx} className="flex flex-col md:flex-row items-center gap-8 bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm group/match">
                                            <div className="flex-1 font-black text-gray-900 uppercase tracking-widest text-sm">{pair.left}</div>
                                            <div className="hidden md:block text-gray-200 group-hover/match:text-passion-500 transition-colors">
                                              <ChevronRight className="w-8 h-8" />
                                            </div>
                                            <select
                                              disabled={showFeedback[ex.id] && isCorrect}
                                              value={matchingSelections[ex.id]?.[pair.left] || ''}
                                              onChange={(e) => handleMatchingChange(ex.id, pair.left, e.target.value)}
                                              className="flex-1 w-full md:w-auto px-8 py-4 rounded-2xl border-2 border-gray-100 focus:border-passion-500 outline-none bg-gray-50/50 text-sm font-black transition-all shadow-inner"
                                            >
                                              <option value="">Select match...</option>
                                              {ex.matchingPairs?.map(p => p.right).sort().map(r => (
                                                <option key={r} value={r}>{r}</option>
                                              ))}
                                            </select>
                                          </div>
                                        ))}
                                      </div>
                                    ) : ex.type === 'fill-in-the-blank' || ex.type === 'click-and-drop' ? (
                                      <div className="space-y-8">
                                        {ex.wordBank && (
                                          <div className="flex flex-wrap gap-4 p-8 bg-gray-50/50 rounded-[2.5rem] border border-gray-100 shadow-inner">
                                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] w-full mb-4">Word Bank:</span>
                                            {ex.wordBank.map(word => (
                                              <button
                                                key={word}
                                                disabled={showFeedback[ex.id] && isCorrect}
                                                onClick={() => {
                                                  if (ex.type === 'click-and-drop') {
                                                    const current = userAnswers[ex.id] || '';
                                                    const parts = current.split(',').map(p => p.trim()).filter(p => p);
                                                    handleAnswerChange(ex.id, [...parts, word].join(', '));
                                                  }
                                                }}
                                                className="px-6 py-3 bg-white border border-gray-100 rounded-2xl text-xs font-black text-gray-700 shadow-sm uppercase tracking-widest hover:scale-105 hover:border-passion-500 hover:text-passion-500 transition-all active:scale-95"
                                              >
                                                {word}
                                              </button>
                                            ))}
                                          </div>
                                        )}
                                        <div className="p-10 bg-white rounded-[2.5rem] border-2 border-gray-100 shadow-sm">
                                          <p className="text-xl text-gray-700 leading-loose">
                                            {(ex as any).questionText?.split('[blank]').map((part: string, i: number, arr: any[]) => (
                                              <React.Fragment key={i}>
                                                {part}
                                                {i < arr.length - 1 && (
                                                  <span className="inline-block mx-2 min-w-[120px] border-b-4 border-passion-200 px-4 text-passion-600 font-bold">
                                                    {(userAnswers[ex.id] || '').split(',')[i]?.trim() || '_______'}
                                                  </span>
                                                )}
                                              </React.Fragment>
                                            ))}
                                          </p>
                                        </div>
                                        <input
                                          type="text"
                                          disabled={showFeedback[ex.id] && isCorrect}
                                          value={userAnswers[ex.id] || ''}
                                          onChange={(e) => handleAnswerChange(ex.id, e.target.value)}
                                          placeholder={ex.type === 'click-and-drop' ? "Click words above or type answers separated by commas..." : "Type your answers separated by commas..."}
                                          className={`w-full p-8 rounded-[2.5rem] border-2 focus:outline-none focus:ring-8 focus:ring-passion-500/5 bg-white text-2xl font-bold transition-all shadow-inner ${
                                            showFeedback[ex.id]
                                              ? isCorrect
                                                ? 'border-green-500 bg-green-50 text-green-700'
                                                : 'border-passion-500 bg-passion-50 text-passion-700'
                                              : 'border-gray-100 focus:border-passion-500'
                                          }`}
                                        />
                                      </div>
                                    ) : (
                                      <div className="space-y-8">
                                        {ex.wordBank && (
                                          <div className="flex flex-wrap gap-4 p-8 bg-gray-50/50 rounded-[2.5rem] border border-gray-100 shadow-inner">
                                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] w-full mb-4">Word Bank:</span>
                                            {ex.wordBank.map(word => (
                                              <span key={word} className="px-6 py-3 bg-white border border-gray-100 rounded-2xl text-xs font-black text-gray-700 shadow-sm uppercase tracking-widest hover:scale-105 transition-transform cursor-default">
                                                {word}
                                              </span>
                                            ))}
                                          </div>
                                        )}
                                        <input
                                          type="text"
                                          disabled={showFeedback[ex.id] && isCorrect}
                                          value={userAnswers[ex.id] || ''}
                                          onChange={(e) => handleAnswerChange(ex.id, e.target.value)}
                                          placeholder="Type your answer here..."
                                          className={`w-full p-8 rounded-[2.5rem] border-2 focus:outline-none focus:ring-8 focus:ring-passion-500/5 bg-white text-2xl font-bold transition-all shadow-inner ${
                                            showFeedback[ex.id]
                                              ? isCorrect
                                                ? 'border-green-500 bg-green-50 text-green-700'
                                                : 'border-passion-500 bg-passion-50 text-passion-700'
                                              : 'border-gray-100 focus:border-passion-500'
                                          }`}
                                        />
                                      </div>
                                    )}

                                    <div className="flex items-center gap-6">
                                      {!showFeedback[ex.id] || !isCorrect ? (
                                        <button
                                          onClick={() => checkAnswer(ex.id)}
                                          className="px-10 py-4 passion-gradient text-white rounded-2xl text-sm font-black hover:scale-[1.05] active:scale-[0.95] transition-all shadow-xl shadow-passion-500/20 uppercase tracking-widest"
                                        >
                                          Check Answer
                                        </button>
                                      ) : null}
                                      
                                      {showFeedback[ex.id] && !isCorrect && (
                                        <button
                                          onClick={() => resetAnswer(ex.id)}
                                          className="flex items-center gap-3 px-8 py-4 text-gray-400 hover:text-passion-500 font-black text-xs transition-all uppercase tracking-widest hover:bg-passion-50 rounded-2xl"
                                        >
                                          <RotateCcw className="w-5 h-5" />
                                          Edit Answer
                                        </button>
                                      )}

                                      {showFeedback[ex.id] && (
                                        <div className="flex items-center gap-4">
                                          {isCorrect ? (
                                            <motion.div 
                                              initial={{ scale: 0.5, opacity: 0 }}
                                              animate={{ scale: 1, opacity: 1 }}
                                              className="flex items-center gap-3 text-green-600 font-black text-xs uppercase tracking-widest bg-green-50 px-6 py-3 rounded-full border border-green-100"
                                            >
                                              <CheckCircle2 className="w-6 h-6" />
                                              Perfect Flow!
                                            </motion.div>
                                          ) : (
                                            <motion.div 
                                              initial={{ scale: 0.5, opacity: 0 }}
                                              animate={{ scale: 1, opacity: 1 }}
                                              className="flex items-center gap-3 text-passion-600 font-black text-xs uppercase tracking-widest bg-passion-50 px-6 py-3 rounded-full border border-passion-100"
                                            >
                                              <XCircle className="w-6 h-6" />
                                              Not quite. Try again!
                                            </motion.div>
                                          )}
                                        </div>
                                      )}
                                    </div>

                                    {showFeedback[ex.id] && (
                                      <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="p-10 bg-white rounded-[2.5rem] border border-gray-100 shadow-2xl shadow-gray-200/50 relative overflow-hidden"
                                      >
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-creativity-500/5 rounded-full -mr-12 -mt-12" />
                                        <div className="flex items-start gap-6 relative z-10">
                                          <div className="p-3 creative-gradient text-white rounded-2xl shadow-lg shadow-creativity-500/20">
                                            <HelpCircle className="w-8 h-8" />
                                          </div>
                                          <div>
                                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-4">Pedagogical Insight</p>
                                            <p className="text-xl text-gray-700 leading-relaxed font-medium">{ex.explanation}</p>
                                            {!isCorrect && (
                                              <div className="mt-8 p-6 bg-green-50 rounded-2xl border border-green-100">
                                                <p className="text-[10px] font-black text-green-600 uppercase tracking-widest mb-2">Target Answer</p>
                                                <p className="text-2xl font-black text-green-700 italic">"{ex.correctAnswer}"</p>
                                              </div>
                                            )}
                                          </div>
                                        </div>
                                      </motion.div>
                                    )}
                                  </div>
                                </div>
                              );
                            })}

                          {unit.lessonContent && (
                            <div className="mt-16 pt-16 border-t border-gray-100">
                              <h5 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-10 flex items-center gap-4">
                                <div className="p-2 bg-gray-100 rounded-lg">
                                  <Award className="w-5 h-5 text-gray-600" />
                                </div>
                                Learning Style Activities
                              </h5>
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                {unit.lessonContent.learningStyleActivities.visual && (
                                  <div className="glass-card p-8 rounded-[2rem] border border-flow-500/10 bg-flow-500/5 group hover:bg-flow-500/10 transition-all">
                                    <div className="text-flow-600 font-black text-[10px] uppercase tracking-widest mb-4 flex items-center gap-2">
                                      <div className="w-2 h-2 rounded-full bg-flow-500" />
                                      Visual Learner
                                    </div>
                                    <p className="text-sm text-gray-700 font-medium leading-relaxed">{unit.lessonContent.learningStyleActivities.visual}</p>
                                  </div>
                                )}
                                {unit.lessonContent.learningStyleActivities.auditory && (
                                  <div className="glass-card p-8 rounded-[2rem] border border-creativity-500/10 bg-creativity-500/5 group hover:bg-creativity-500/10 transition-all">
                                    <div className="text-creativity-600 font-black text-[10px] uppercase tracking-widest mb-4 flex items-center gap-2">
                                      <div className="w-2 h-2 rounded-full bg-creativity-500" />
                                      Auditory Learner
                                    </div>
                                    <p className="text-sm text-gray-700 font-medium leading-relaxed">{unit.lessonContent.learningStyleActivities.auditory}</p>
                                  </div>
                                )}
                                {unit.lessonContent.learningStyleActivities.kinesthetic && (
                                  <div className="glass-card p-8 rounded-[2rem] border border-energy-500/10 bg-energy-500/5 group hover:bg-energy-500/10 transition-all">
                                    <div className="text-energy-600 font-black text-[10px] uppercase tracking-widest mb-4 flex items-center gap-2">
                                      <div className="w-2 h-2 rounded-full bg-energy-500" />
                                      Kinesthetic Learner
                                    </div>
                                    <p className="text-sm text-gray-700 font-medium leading-relaxed">{unit.lessonContent.learningStyleActivities.kinesthetic}</p>
                                  </div>
                                )}
                              </div>
                            </div>
                          )}

                          {/* Topic-specific Writing Task */}
                          <div className="mt-16 pt-16 border-t border-gray-100">
                            <div className="passion-gradient text-white rounded-[2.5rem] p-10 shadow-2xl shadow-passion-500/20 relative overflow-hidden">
                              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20" />
                              
                              <div className="flex items-center justify-between mb-8 relative z-10">
                                <div className="flex items-center gap-4">
                                  <div className="p-3 bg-white/20 backdrop-blur-md rounded-2xl">
                                    <Pencil className="w-7 h-7" />
                                  </div>
                                  <h4 className="text-3xl font-black tracking-tight">Writing Task: {selectedTopic}</h4>
                                </div>
                                {submittedWriting[`${unit.id}-${selectedTopic}`] && (
                                  <div className="flex items-center gap-2 bg-white/20 text-white px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest backdrop-blur-md">
                                    <Check className="w-4 h-4" />
                                    Submitted
                                  </div>
                                )}
                              </div>
                              <p className="text-white/80 mb-8 text-xl font-medium leading-relaxed relative z-10">
                                {unit.topicExplanations?.[selectedTopic]?.prompt || (
                                  <>
                                    Write 5 original sentences using <strong>{selectedTopic}</strong> correctly. 
                                    Focus on the concepts you just practiced.
                                  </>
                                )}
                              </p>
                              <textarea
                                value={writingTasks[`${unit.id}-${selectedTopic}`] || ''}
                                onChange={(e) => setWritingTasks(prev => ({ ...prev, [`${unit.id}-${selectedTopic}`]: e.target.value }))}
                                placeholder={`Type your 5 sentences about ${selectedTopic} here...`}
                                className="w-full h-56 p-8 bg-white/10 border border-white/20 rounded-[2rem] text-white placeholder-white/40 focus:outline-none focus:ring-4 focus:ring-white/20 transition-all text-lg font-medium backdrop-blur-sm relative z-10"
                              />
                              <div className="mt-8 flex flex-col sm:flex-row justify-between items-center gap-6 relative z-10">
                                <div className="flex items-center gap-6">
                                  <div className="flex flex-col">
                                    <p className="text-[10px] font-black text-white/60 uppercase tracking-[0.2em] mb-1">Progress</p>
                                    <p className="text-sm font-black text-white">
                                      {writingTasks[`${unit.id}-${selectedTopic}`]?.split(/[.!?]+/).filter(s => s.trim().length > 0).length || 0} / 5 Sentences
                                    </p>
                                  </div>
                                  {writingTasks[`${unit.id}-${selectedTopic}`]?.split(/[.!?]+/).filter(s => s.trim().length > 0).length >= 5 && (
                                    <motion.span 
                                      initial={{ scale: 0 }}
                                      animate={{ scale: 1 }}
                                      className="px-4 py-1.5 bg-green-500 text-white text-[10px] font-black rounded-full uppercase tracking-widest shadow-lg shadow-green-500/40"
                                    >
                                      Goal Reached!
                                    </motion.span>
                                  )}
                                </div>
                                <div className="flex gap-4">
                                  {submittedWriting[`${unit.id}-${selectedTopic}`] && (
                                    <button 
                                      onClick={() => setSubmittedWriting(prev => ({ ...prev, [`${unit.id}-${selectedTopic}`]: false }))}
                                      className="flex items-center gap-2 px-6 py-3 text-white/80 hover:text-white font-black text-xs transition-all uppercase tracking-widest"
                                    >
                                      <RotateCcw className="w-4 h-4" />
                                      Improve
                                    </button>
                                  )}
                                  <button 
                                    onClick={() => handleWritingSubmit(unit.id, selectedTopic, unit.topicExplanations?.[selectedTopic]?.prompt || unit.writingPrompt)}
                                    disabled={isAnalyzing[`${unit.id}-${selectedTopic}`] || !writingTasks[`${unit.id}-${selectedTopic}`] || writingTasks[`${unit.id}-${selectedTopic}`].split(/[.!?]+/).filter(s => s.trim().length > 0).length < 5}
                                    className="flex items-center gap-3 px-8 py-4 bg-white text-passion-600 rounded-2xl font-black hover:scale-[1.05] transition-all shadow-xl shadow-black/10 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-widest text-sm"
                                  >
                                    {isAnalyzing[`${unit.id}-${selectedTopic}`] ? (
                                      <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        Analyzing...
                                      </>
                                    ) : (
                                      <>
                                        <Send className="w-5 h-5" />
                                        {submittedWriting[`${unit.id}-${selectedTopic}`] ? 'Update' : 'Submit'}
                                      </>
                                    )}
                                  </button>
                                </div>
                              </div>

                              {submittedWriting[`${unit.id}-${selectedTopic}`] && writingFeedback[`${unit.id}-${selectedTopic}`] && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  className="mt-12 space-y-10 relative z-10"
                                >
                                  <div className="glass-card p-10 rounded-[2.5rem] border border-white/20 bg-white/5 backdrop-blur-md">
                                    <div className="flex items-center justify-between mb-8">
                                      <h5 className="text-white/60 font-black text-xs uppercase tracking-[0.2em]">AI Feedback & Analysis</h5>
                                      <div className="flex items-center gap-3 bg-white/10 px-6 py-3 rounded-2xl border border-white/20">
                                        <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                                        <span className="text-white text-2xl font-black">{writingFeedback[`${unit.id}-${selectedTopic}`].overallScore}<span className="text-sm text-white/40">/100</span></span>
                                      </div>
                                    </div>
                                    
                                    <p className="text-white text-2xl font-medium mb-12 leading-relaxed italic">
                                      "{writingFeedback[`${unit.id}-${selectedTopic}`].feedback}"
                                    </p>

                                    <div className="mb-12 p-8 bg-black/20 rounded-[2rem] border border-white/10">
                                      <h6 className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] mb-6">Your Text with Analysis</h6>
                                      <div className="text-white text-2xl leading-relaxed font-medium">
                                        <HighlightedText 
                                          text={writingTasks[`${unit.id}-${selectedTopic}`]} 
                                          corrections={writingFeedback[`${unit.id}-${selectedTopic}`].corrections} 
                                        />
                                      </div>
                                      <div className="mt-8 flex flex-wrap gap-4">
                                        <div className="flex items-center gap-2">
                                          <div className="w-3 h-3 rounded-full bg-red-500/60 border border-red-500"></div>
                                          <span className="text-[10px] text-white/60 uppercase font-black tracking-widest">Spelling</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                          <div className="w-3 h-3 rounded-full bg-amber-500/60 border border-amber-500"></div>
                                          <span className="text-[10px] text-white/60 uppercase font-black tracking-widest">Grammar</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                          <div className="w-3 h-3 rounded-full bg-blue-500/60 border border-blue-500"></div>
                                          <span className="text-[10px] text-white/60 uppercase font-black tracking-widest">Punctuation</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                          <div className="w-3 h-3 rounded-full bg-purple-500/60 border border-purple-500"></div>
                                          <span className="text-[10px] text-white/60 uppercase font-black tracking-widest">Word Order</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                          <div className="w-3 h-3 rounded-full bg-emerald-500/60 border border-emerald-500"></div>
                                          <span className="text-[10px] text-white/60 uppercase font-black tracking-widest">Vocabulary</span>
                                        </div>
                                      </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                      <div className="space-y-6">
                                        <h6 className="text-[10px] font-black text-green-400 uppercase tracking-[0.3em]">Strengths</h6>
                                        <ul className="space-y-4">
                                          {writingFeedback[`${unit.id}-${selectedTopic}`].strengths.map((s, i) => (
                                            <li key={i} className="flex items-start gap-4 text-lg text-white/80 font-medium">
                                              <CheckCircle2 className="w-6 h-6 text-green-400 mt-0.5 flex-shrink-0" />
                                              {s}
                                            </li>
                                          ))}
                                        </ul>
                                      </div>
                                      <div className="space-y-6">
                                        <h6 className="text-[10px] font-black text-passion-400 uppercase tracking-[0.3em]">Areas for Improvement</h6>
                                        <ul className="space-y-4">
                                          {writingFeedback[`${unit.id}-${selectedTopic}`].weaknesses.map((w, i) => (
                                            <li key={i} className="flex items-start gap-4 text-lg text-white/80 font-medium">
                                              <AlertCircle className="w-6 h-6 text-passion-400 mt-0.5 flex-shrink-0" />
                                              {w}
                                            </li>
                                          ))}
                                        </ul>
                                      </div>
                                    </div>
                                  </div>

                                  <div className="space-y-6">
                                    <h5 className="text-white/40 font-black text-xs uppercase tracking-[0.3em] ml-4">Detailed Sentence Corrections</h5>
                                    {writingFeedback[`${unit.id}-${selectedTopic}`].corrections.map((c, i) => (
                                      <div key={i} className="glass-card border border-white/10 rounded-[2rem] p-8 space-y-6">
                                        <div className="space-y-3">
                                          <div className="flex items-center justify-between">
                                            <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em]">Original</p>
                                            <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                                              c.errorType === 'Spelling' ? 'bg-red-500/20 text-red-400' :
                                              c.errorType === 'Grammar' ? 'bg-amber-500/20 text-amber-400' :
                                              c.errorType === 'Punctuation' ? 'bg-blue-500/20 text-blue-400' :
                                              c.errorType === 'Word Order' ? 'bg-purple-500/20 text-purple-400' :
                                              c.errorType === 'Vocabulary' ? 'bg-emerald-500/20 text-emerald-400' :
                                              'bg-white/10 text-white/60'
                                            }`}>
                                              {c.errorType}
                                            </span>
                                          </div>
                                          <p className="text-white/60 text-lg italic font-medium">
                                            "<HighlightedText text={c.original} corrections={[c]} />"
                                          </p>
                                        </div>
                                        <div className="space-y-3">
                                          <p className="text-[10px] font-black text-green-400 uppercase tracking-[0.2em]">Corrected</p>
                                          <p className="text-white text-xl font-black tracking-tight">"{c.corrected}"</p>
                                        </div>
                                        <div className="flex items-start gap-4 bg-white/5 p-6 rounded-2xl border border-white/10">
                                          <HelpCircle className="w-6 h-6 text-white/40 mt-0.5 flex-shrink-0" />
                                          <p className="text-sm text-white/80 leading-relaxed font-medium">{c.explanation}</p>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </motion.div>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
      {showSpeakingActivity && user && (
        <SpeakingActivity 
          userId={user.uid} 
          onClose={() => setShowSpeakingActivity(false)} 
        />
      )}
    </div>
  );
}
