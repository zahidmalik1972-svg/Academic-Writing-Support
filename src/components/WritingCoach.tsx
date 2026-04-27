import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Send, 
  Loader2, 
  AlignLeft, 
  AlignCenter, 
  AlignRight, 
  AlignJustify, 
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  FileText,
  Upload,
  User,
  Save,
  Check
} from 'lucide-react';
import { analyzeWritingDraft } from '../services/geminiService';
import { WritingDraftFeedback } from '../types';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

interface WritingCoachProps {
  user?: any;
  userProfile?: any;
}

const WritingCoach: React.FC<WritingCoachProps> = ({ user, userProfile }) => {
  const [text, setText] = useState('');
  const [alignment, setAlignment] = useState<'left' | 'center' | 'right' | 'justify'>('left');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [feedback, setFeedback] = useState<WritingDraftFeedback['analysis'] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [studentName, setStudentName] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isAdmin = userProfile?.role === 'admin' || userProfile?.role === 'teacher';

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'text/plain' && !file.name.endsWith('.txt')) {
      setError('Currently only .txt files are supported for direct upload. For other files, please copy and paste the text.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      setText(content);
      setError(null);
    };
    reader.onerror = () => setError('Failed to read file.');
    reader.readAsText(file);
  };

  const handleAnalyze = async () => {
    if (!text.trim() || text.length < 50) {
      setError('Please write or upload at least 50 characters to receive detailed feedback.');
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    setSaveStatus('idle');
    try {
      const result = await analyzeWritingDraft(text);
      setFeedback(result);
    } catch (err: any) {
      setError('Failed to analyze your draft. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSaveToHistory = async () => {
    if (!feedback || !user) return;
    
    setIsSaving(true);
    setSaveStatus('idle');
    try {
      await addDoc(collection(db, 'writing_drafts'), {
        studentId: user.uid,
        studentName: isAdmin ? (studentName || 'Unknown Student') : (userProfile?.displayName || user?.displayName || 'Student'),
        draftText: text,
        analysis: feedback,
        timestamp: serverTimestamp(),
        courseLevel: userProfile?.courseLevel || 'ELPR 220'
      });
      setSaveStatus('success');
      setTimeout(() => setSaveStatus('idle'), 3000);
    } catch (err) {
      console.error("Error saving draft:", err);
      setSaveStatus('error');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">Academic Writing Coach</h2>
          <p className="text-gray-500 font-medium">Draft your essay and receive professional AI feedback instantly.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="w-12 h-12 bg-white border border-gray-100 rounded-2xl flex items-center justify-center text-gray-400 hover:text-energy-600 transition-all shadow-sm"
            title="Upload Text File"
          >
            <Upload className="w-5 h-5" />
          </button>
          <div className="w-12 h-12 bg-energy-50 rounded-2xl flex items-center justify-center">
            <FileText className="w-6 h-6 text-energy-600" />
          </div>
        </div>
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileUpload} 
          accept=".txt" 
          className="hidden" 
        />
      </div>

      <div className="glass-card rounded-[2rem] p-6 shadow-xl border border-gray-100">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-4 mb-6">
          <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-xl border border-gray-100 overflow-x-auto">
            <button 
              onClick={() => setAlignment('left')}
              className={`p-2 rounded-lg transition-all ${alignment === 'left' ? 'bg-white text-energy-600 shadow-sm' : 'text-gray-400 hover:bg-white'}`}
            >
              <AlignLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setAlignment('center')}
              className={`p-2 rounded-lg transition-all ${alignment === 'center' ? 'bg-white text-energy-600 shadow-sm' : 'text-gray-400 hover:bg-white'}`}
            >
              <AlignCenter className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setAlignment('right')}
              className={`p-2 rounded-lg transition-all ${alignment === 'right' ? 'bg-white text-energy-600 shadow-sm' : 'text-gray-400 hover:bg-white'}`}
            >
              <AlignRight className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setAlignment('justify')}
              className={`p-2 rounded-lg transition-all ${alignment === 'justify' ? 'bg-white text-energy-600 shadow-sm' : 'text-gray-400 hover:bg-white'}`}
            >
              <AlignJustify className="w-5 h-5" />
            </button>
          </div>

          {isAdmin && (
            <div className="flex-1 min-w-[200px] relative group">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Student Name (optional)"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-100 focus:border-energy-500 outline-none bg-gray-50/50 text-sm font-bold transition-all"
              />
            </div>
          )}

          <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2 whitespace-nowrap ml-auto">
            Length: {text.length} chars
          </div>
        </div>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Start writing your academic essay here or upload a .txt file..."
          className={`w-full h-80 p-8 rounded-2xl border-none focus:ring-2 focus:ring-energy-500 outline-none bg-white font-medium text-lg leading-relaxed shadow-inner overflow-y-auto resize-none transition-all placeholder:text-gray-300`}
          style={{ textAlign: alignment }}
        />

        <div className="mt-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-energy-500 animate-pulse" />
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Live AI Guidance Enabled</p>
          </div>
          <div className="flex gap-3">
            {feedback && user && (
              <button
                onClick={handleSaveToHistory}
                disabled={isSaving}
                className={`flex items-center gap-2 px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${
                  saveStatus === 'success' 
                    ? 'bg-green-100 text-green-700' 
                    : saveStatus === 'error'
                      ? 'bg-red-100 text-red-700'
                      : 'bg-white border border-gray-100 text-gray-500 hover:border-energy-500 hover:text-energy-600'
                }`}
              >
                {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : saveStatus === 'success' ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
                {saveStatus === 'success' ? 'Saved' : 'Save to Profile'}
              </button>
            )}
            <button
              disabled={isAnalyzing || !text.trim()}
              onClick={handleAnalyze}
              className="px-8 py-4 bg-energy-600 hover:bg-energy-700 text-white rounded-2xl font-black flex items-center gap-3 transition-all shadow-xl shadow-energy-500/20 disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-widest text-xs"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  Get Professional Feedback
                  <Sparkles className="w-4 h-4 text-energy-200" />
                </>
              )}
            </button>
          </div>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 p-4 bg-red-50 text-red-700 rounded-xl border border-red-100 flex items-center gap-3 text-sm font-medium"
          >
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            {error}
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {feedback && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="space-y-6"
          >
            <div className="grid md:grid-cols-2 gap-6">
              {/* Structure Section */}
              <div className="glass-card rounded-[2rem] p-8 border border-gray-100">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                    <AlignLeft className="w-5 h-5 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-black text-gray-900 uppercase tracking-tight">Structure & Thesis</h3>
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">Essay Structure</p>
                    <p className="text-gray-600 font-medium leading-relaxed">{feedback.structure}</p>
                  </div>
                  <div className="pt-4 border-t border-gray-50">
                    <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">Thesis Statement</p>
                    <p className="text-gray-600 font-medium leading-relaxed">{feedback.thesisClarity}</p>
                  </div>
                </div>
              </div>

              {/* Language Section */}
              <div className="glass-card rounded-[2rem] p-8 border border-gray-100">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-amber-600" />
                  </div>
                  <h3 className="text-xl font-black text-gray-900 uppercase tracking-tight">Grammar & Cohesion</h3>
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="text-[10px] font-black text-amber-600 uppercase tracking-widest mb-1">Cohesion & Transitions</p>
                    <p className="text-gray-600 font-medium leading-relaxed">{feedback.cohesion}</p>
                  </div>
                  <div className="pt-4 border-t border-gray-50">
                    <p className="text-[10px] font-black text-amber-600 uppercase tracking-widest mb-1">Grammar & Style</p>
                    <p className="text-gray-600 font-medium leading-relaxed">{feedback.grammarWordChoice}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Suggestions */}
            <div className="glass-card rounded-[2rem] p-8 border border-gray-100 bg-energy-50/30">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-energy-50 rounded-xl flex items-center justify-center">
                  <Lightbulb className="w-5 h-5 text-energy-600" />
                </div>
                <h3 className="text-xl font-black text-gray-900 uppercase tracking-tight">Actionable Suggestions</h3>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {feedback.suggestions.map((s, i) => (
                  <div key={i} className="p-6 bg-white rounded-2xl shadow-sm border border-energy-100">
                    <div className="w-8 h-8 rounded-full bg-energy-50 flex items-center justify-center text-energy-600 font-black text-xs mb-4">
                      {i + 1}
                    </div>
                    <p className="text-gray-700 font-medium leading-relaxed">{s}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Overall Assessment */}
            <div className="bg-energy-900 rounded-[2rem] p-10 text-white shadow-2xl shadow-energy-500/20">
              <div className="flex items-center gap-4 mb-6">
                <CheckCircle2 className="w-8 h-8 text-energy-400" />
                <h3 className="text-2xl font-black uppercase tracking-tight text-energy-50">Summary Report</h3>
              </div>
              <p className="text-xl font-medium leading-relaxed italic text-energy-100 opacity-90">
                "{feedback.overallAssessment}"
              </p>
              <div className="mt-8 pt-8 border-t border-energy-800 flex justify-end">
                <button 
                  onClick={() => window.print()}
                  className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-xl font-black text-xs uppercase tracking-widest transition-all"
                >
                  Save Feedback as PDF
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default WritingCoach;
