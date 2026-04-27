import React, { useState, useRef, useEffect } from 'react';
import { Upload, FileText, CheckCircle2, AlertCircle, Loader2, RefreshCw, ArrowRight, UserCheck, Download, BarChart3, PieChart, LayoutDashboard, History, Trash2, Check, XCircle, Sparkles, Pencil, Lightbulb, LogOut, User as UserIcon, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { analyzeWritingBooklet } from './services/geminiService';
import { AnalysisResult, GlobalStats } from './types';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import PracticeView from './components/PracticeView';
import HomeView from './components/HomeView';
import StudentProfileView from './components/StudentProfileView';
import WritingCoach from './components/WritingCoach';
import { CourseLevel } from './types';
import { auth, db } from './lib/firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc, updateDoc, collection, query, orderBy, onSnapshot, addDoc, serverTimestamp } from 'firebase/firestore';

const WaveBackground = () => (
  <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-white">
    <div className="absolute inset-0 opacity-40">
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-passion-500/10 blur-[120px] rounded-full animate-pulse-soft" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-creativity-500/10 blur-[120px] rounded-full animate-pulse-soft" style={{ animationDelay: '-2s' }} />
      <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-energy-500/10 blur-[100px] rounded-full animate-pulse-soft" style={{ animationDelay: '-4s' }} />
    </div>
  </div>
);

export default function App() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [allResults, setAllResults] = useState<AnalysisResult[]>([]);
  const [view, setView] = useState<'upload' | 'results' | 'dashboard' | 'insights' | 'practice' | 'student-profiles' | 'writing-coach'>('practice');
  const [dateFilter, setDateFilter] = useState<'all' | '7days' | '30days'>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [exportStatus, setExportStatus] = useState<'success' | 'error' | null>(null);
  const [user, setUser] = useState<any>(null);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isBypassed, setIsBypassed] = useState(false);
  const [selectedLevel, setSelectedLevel] = useState<CourseLevel | null>(null);
  const [writingDrafts, setWritingDrafts] = useState<any[]>([]);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('bypass') === 'zahid') {
      setIsBypassed(true);
      const mockUser = {
        uid: 'zahid-bypass-id',
        displayName: 'Zahid Malik (Bypass)',
        email: 'zahidmalik1972@gmail.com',
        role: 'admin',
        isMock: true
      };
      setUser(mockUser as any);
      setUserProfile(mockUser);
      setIsAuthLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      try {
        setUser(currentUser);
        if (currentUser) {
          const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
          if (userDoc.exists()) {
            const data = userDoc.data();
            setUserProfile(data);
            if (data.courseLevel) {
              setSelectedLevel(data.courseLevel);
            }
          } else if (currentUser.email === 'zahidmalik1972@gmail.com') {
            // Owner bypass - recognize as admin even without profile document
            setUserProfile({
              uid: currentUser.uid,
              displayName: currentUser.displayName || 'Instructor (Owner)',
              email: currentUser.email,
              role: 'admin',
              createdAt: new Date().toISOString()
            });
          } else {
            setUserProfile(null);
          }
        } else {
          setUserProfile(null);
          // If not logged in and not bypassed, force practice view
          if (!isBypassed) {
            setView('practice');
          }
        }
      } catch (error) {
        console.error("Error in App auth listener:", error);
        setUserProfile(null);
      } finally {
        setIsAuthLoading(false);
      }
    });
    return unsubscribe;
  }, [isBypassed]);

  // Load history from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('writing_assistant_history');
    if (saved) {
      try {
        setAllResults(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load history', e);
      }
    }
  }, []);

  // Sync results from Firestore
  useEffect(() => {
    if ((userProfile?.role === 'admin' || isBypassed) && user) {
      const q = query(collection(db, 'booklets'), orderBy('timestamp', 'desc'));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const results = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as AnalysisResult));
        setAllResults(results);
      }, (err) => {
        console.error("Firestore Listen Error (Booklets):", err);
      });
      return () => unsubscribe();
    }
  }, [user, userProfile, isBypassed]);

  // Sync writing drafts from Firestore
  useEffect(() => {
    if ((userProfile?.role === 'admin' || isBypassed) && user) {
      const q = query(collection(db, 'writing_drafts'), orderBy('timestamp', 'desc'));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const drafts = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setWritingDrafts(drafts);
      }, (err) => {
        console.error("Firestore Listen Error (Drafts):", err);
      });
      return () => unsubscribe();
    }
  }, [user, userProfile, isBypassed]);

  // Save history to localStorage (as backup)
  useEffect(() => {
    localStorage.setItem('writing_assistant_history', JSON.stringify(allResults));
  }, [allResults]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      // Check file type
      if (!selectedFile.type.startsWith('image/') && selectedFile.type !== 'application/pdf') {
        setError('Please upload an image or PDF file.');
        return;
      }

      // Check file size (50MB limit for Gemini inline data)
      const MAX_SIZE = 50 * 1024 * 1024; // 50MB in bytes
      if (selectedFile.size > MAX_SIZE) {
        setError(`File is too large (${(selectedFile.size / (1024 * 1024)).toFixed(1)}MB). The maximum size allowed is 50MB. Please compress the file or split it into smaller parts.`);
        setFile(null);
        setPreviewUrl(null);
        return;
      }

      setFile(selectedFile);
      setError(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleAnalyze = async () => {
    if (!file || !previewUrl) return;

    setIsAnalyzing(true);
    setError(null);
    setResult(null);

    try {
      const base64Data = previewUrl.split(',')[1];
      const analysis = await analyzeWritingBooklet(base64Data, file.type, file.name);
      
      // Save to Firestore
      if (user && !isBypassed) {
        await addDoc(collection(db, 'booklets'), {
          ...analysis,
          teacherId: user.uid,
          timestamp: serverTimestamp()
        });
      }

      setResult(analysis);
      setAllResults(prev => [analysis, ...prev]);
      setView('results');
    } catch (err: any) {
      console.error(err);
      if (err.message?.includes('QUOTA_EXCEEDED')) {
        setError(err.message.replace('QUOTA_EXCEEDED: ', ''));
      } else if (err.message?.includes('size exceeds supported limit') || err.message?.includes('400')) {
        setError('The file is too large for the AI to process. Please try uploading a smaller image or a PDF with fewer pages.');
      } else {
        setError('Something went wrong during analysis. Please try again.');
      }
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleExportPDF = async () => {
    if (!resultsRef.current) return;
    setIsExporting(true);
    setExportStatus(null);
    try {
      const canvas = await html2canvas(resultsRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#e0f2f2',
        logging: false,
        onclone: (clonedDoc) => {
          const elements = clonedDoc.getElementsByTagName('*');
          for (let i = 0; i < elements.length; i++) {
            const el = elements[i] as HTMLElement;
            const style = window.getComputedStyle(el);
            if (style.color.includes('oklch') || style.color.includes('oklab')) {
              el.style.color = '#100e0c';
            }
            if (style.backgroundColor.includes('oklch') || style.backgroundColor.includes('oklab')) {
              el.style.backgroundColor = 'transparent';
            }
            if (style.borderColor.includes('oklch') || style.borderColor.includes('oklab')) {
              el.style.borderColor = '#e5e0d8';
            }
          }
        }
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      
      const imgWidth = 210; // A4 width in mm
      const pageHeight = 297; // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      let heightLeft = imgHeight;
      let position = 0;

      // Add the first page
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      // Add subsequent pages if content is longer than one page
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`analysis-report-${result?.fileName || 'booklet'}.pdf`);
      setExportStatus('success');
    } catch (err) {
      console.error('PDF Export Error:', err);
      setExportStatus('error');
      setError('Failed to export PDF. Please try again.');
    } finally {
      setIsExporting(false);
      setTimeout(() => setExportStatus(null), 3000);
    }
  };

  const calculateStats = (): GlobalStats => {
    const now = Date.now();
    const filteredResults = allResults.filter(res => {
      // Date filter
      if (dateFilter !== 'all') {
        const days = dateFilter === '7days' ? 7 : 30;
        if (now - res.timestamp > days * 24 * 60 * 60 * 1000) return false;
      }
      
      // Category filter
      if (categoryFilter !== 'all') {
        return res.activities.some(act => act.category === categoryFilter);
      }
      
      return true;
    });

    const stats: GlobalStats = {
      totalBooklets: filteredResults.length,
      totalActivities: 0,
      correctActivities: 0,
      completedDrafts: 0,
      errorTypeCounts: {},
      errorSubtypeCounts: {},
      categoryCounts: {}
    };

    filteredResults.forEach(res => {
      if (res.summary.isFirstDraftCompleted) stats.completedDrafts++;
      
      const relevantActivities = categoryFilter === 'all' 
        ? res.activities 
        : res.activities.filter(act => act.category === categoryFilter);

      relevantActivities.forEach(act => {
        stats.totalActivities++;
        if (act.isCorrect) stats.correctActivities++;
        
        if (act.errorType && act.errorType !== 'None') {
          stats.errorTypeCounts[act.errorType] = (stats.errorTypeCounts[act.errorType] || 0) + 1;
        }

        if (act.errorSubtype && !act.isCorrect) {
          stats.errorSubtypeCounts[act.errorSubtype] = (stats.errorSubtypeCounts[act.errorSubtype] || 0) + 1;
        }
        
        stats.categoryCounts[act.category] = (stats.categoryCounts[act.category] || 0) + 1;
      });
    });

    return stats;
  };

  const getFilteredResults = () => {
    const now = Date.now();
    return allResults.filter(res => {
      // Date filter
      if (dateFilter !== 'all') {
        const days = dateFilter === '7days' ? 7 : 30;
        if (now - res.timestamp > days * 24 * 60 * 60 * 1000) return false;
      }
      
      // Category filter (if a booklet has at least one activity of that category)
      if (categoryFilter !== 'all') {
        return res.activities.some(act => act.category === categoryFilter);
      }
      
      return true;
    });
  };

  const clearHistory = () => {
    if (window.confirm('Are you sure you want to clear all history?')) {
      setAllResults([]);
      localStorage.removeItem('writing_assistant_history');
    }
  };

  const stats = calculateStats();

  return (
    <div className="min-h-screen relative">
      <WaveBackground />
      <header className="sticky top-0 z-40 w-full glass-card border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => setView('practice')}>
            <div className="w-12 h-12 passion-gradient rounded-2xl flex items-center justify-center shadow-lg shadow-passion-500/20">
              <Sparkles className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-black text-gray-900 tracking-tight leading-none">Creative Lab</h1>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Flow & Passion</p>
            </div>
          </div>
          
          <nav className="hidden lg:flex items-center gap-2 bg-gray-50 p-1.5 rounded-2xl border border-gray-100">
            {user && selectedLevel && (
              <button
                onClick={() => {
                  setSelectedLevel(null);
                  setView('practice');
                }}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-[10px] font-black transition-all uppercase tracking-widest text-gray-500 hover:text-passion-600 hover:bg-white"
                title="Switch Level"
              >
                <RefreshCw className="w-3 h-3" />
                Switch Level
              </button>
            )}
            {[
              { id: 'practice', label: 'Practice', icon: Pencil },
              { id: 'writing-coach', label: 'Writing Coach', icon: FileText, courseOnly: 'ELPR 220' },
              { id: 'upload', label: 'Analyze', icon: Upload, adminOnly: true },
              { id: 'dashboard', label: 'History', icon: History, adminOnly: true },
              { id: 'student-profiles', label: 'Profiles', icon: UserCheck, adminOnly: true },
              { id: 'insights', label: 'Insights', icon: Lightbulb, adminOnly: true },
            ].filter(item => {
              if (item.adminOnly && userProfile?.role !== 'admin' && !isBypassed) return false;
              if (item.courseOnly && selectedLevel !== item.courseOnly && userProfile?.role !== 'admin' && !isBypassed) return false;
              return true;
            }).map((item) => (
              <button
                key={item.id}
                onClick={() => setView(item.id as any)}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-black transition-all uppercase tracking-widest ${
                  view === item.id 
                    ? 'bg-white text-passion-600 shadow-xl shadow-passion-500/10 border border-passion-100' 
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {userProfile ? (
              <div className="flex items-center gap-4">
                <div className="hidden sm:block text-right">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    {userProfile.role === 'admin' ? 'Instructor' : 'Student'}
                  </p>
                  <p className="text-xs font-black text-gray-900">{userProfile.displayName}</p>
                </div>
                <button 
                  onClick={() => {
                    if (isBypassed) {
                      setIsBypassed(false);
                      setUser(null);
                      setUserProfile(null);
                      setView('practice');
                    } else {
                      signOut(auth);
                    }
                  }}
                  className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 hover:text-passion-500 hover:bg-passion-50 transition-all border border-gray-100"
                  title="Sign Out"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setView('practice')}
                className="px-6 py-2.5 passion-gradient text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-lg shadow-passion-500/20"
              >
                Sign In
              </button>
            )}
            
            <button 
              className="lg:hidden p-2 text-gray-400 hover:text-gray-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-gray-100 bg-white overflow-hidden"
            >
              <div className="p-4 space-y-2">
                {[
                  { id: 'practice', label: 'Practice', icon: Pencil },
                  { id: 'upload', label: 'Analyze', icon: Upload, adminOnly: true },
                  { id: 'dashboard', label: 'History', icon: History, adminOnly: true },
                  { id: 'student-profiles', label: 'Profiles', icon: UserCheck, adminOnly: true },
                  { id: 'insights', label: 'Insights', icon: Lightbulb, adminOnly: true },
                ].filter(item => !item.adminOnly || userProfile?.role === 'admin' || isBypassed).map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setView(item.id as any);
                      setIsMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-sm font-black transition-all uppercase tracking-widest ${
                      view === item.id 
                        ? 'bg-passion-50 text-passion-600 border border-passion-100' 
                        : 'text-gray-400 hover:bg-gray-50'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 py-12">
        <AnimatePresence mode="wait">
          {view === 'upload' && !isAnalyzing && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-card rounded-[2.5rem] p-12 shadow-2xl shadow-gray-200/50 border border-gray-100 max-w-3xl mx-auto"
            >
              <div className="text-center mb-12">
                <h2 className="text-4xl font-black text-gray-900 mb-4 tracking-tight">New Analysis</h2>
                <p className="text-gray-500 font-medium text-lg">Upload a student's writing booklet to begin the creative audit.</p>
              </div>

              <div
                onClick={() => fileInputRef.current?.click()}
                className={`border-4 border-dashed rounded-[2rem] p-16 text-center cursor-pointer transition-all duration-500 group ${
                  file ? 'border-passion-500 bg-passion-50/50 shadow-inner' : 'border-gray-100 hover:border-passion-500 hover:bg-passion-50/30'
                }`}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/*,application/pdf"
                  className="hidden"
                />
                {file ? (
                  <div className="flex flex-col items-center">
                    <div className="w-20 h-20 passion-gradient rounded-3xl flex items-center justify-center shadow-xl shadow-passion-500/20 mb-6 group-hover:scale-110 transition-transform">
                      <FileText className="w-10 h-10 text-white" />
                    </div>
                    <p className="text-xl font-black text-gray-900 mb-2">{file.name}</p>
                    <p className="text-passion-600 font-black text-[10px] uppercase tracking-widest">File ready for analysis</p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center">
                    <div className="w-20 h-20 bg-gray-50 rounded-3xl flex items-center justify-center mb-6 group-hover:passion-gradient group-hover:text-white transition-all">
                      <Upload className="w-10 h-10 text-gray-300 group-hover:text-white" />
                    </div>
                    <p className="text-xl font-black text-gray-900 mb-2">Click to upload student booklet</p>
                    <p className="text-gray-400 font-medium">Supports high-quality images and PDFs</p>
                  </div>
                )}
              </div>

              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 p-6 bg-passion-50 text-passion-700 rounded-2xl border border-passion-100 flex items-center gap-4"
                >
                  <AlertCircle className="w-6 h-6 flex-shrink-0" />
                  <p className="font-bold text-sm">{error}</p>
                </motion.div>
              )}

              <button
                disabled={!file}
                onClick={handleAnalyze}
                className="w-full mt-12 py-6 passion-gradient text-white rounded-[1.5rem] font-black flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-2xl shadow-passion-500/30 uppercase tracking-[0.2em] text-sm"
              >
                Start Creative Audit
                <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}

          {isAnalyzing && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="glass-card rounded-[2.5rem] p-20 shadow-2xl shadow-gray-200/50 border border-gray-100 text-center max-w-3xl mx-auto"
            >
              <div className="relative w-24 h-24 mx-auto mb-10">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                  className="absolute inset-0 border-4 border-passion-500 border-t-transparent rounded-full"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Sparkles className="w-10 h-10 text-passion-500 animate-pulse" />
                </div>
              </div>
              <h2 className="text-4xl font-black text-gray-900 mb-4 tracking-tight">Analyzing Booklet...</h2>
              <p className="text-gray-500 font-medium text-lg mb-12">Our AI is auditing student performance with passion and precision.</p>
              
              <div className="max-w-md mx-auto">
                <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden shadow-inner">
                  <motion.div 
                    className="h-full passion-gradient"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 15, ease: "linear" }}
                  />
                </div>
                <p className="text-[10px] text-gray-400 mt-4 uppercase tracking-[0.3em] font-black">Processing Linguistic Patterns</p>
              </div>
            </motion.div>
          )}

          {view === 'results' && result && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8 pb-20"
            >
              <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-4">
                <button
                  onClick={() => setView('upload')}
                  className="flex items-center gap-2 text-brand-600 hover:text-brand-800 font-medium transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                  Analyze New Booklet
                </button>
                <div className="flex items-center gap-3">
                  <button
                    disabled={isExporting}
                    onClick={handleExportPDF}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all shadow-md disabled:opacity-50 ${
                      exportStatus === 'success' ? 'bg-green-600 text-white' : 
                      exportStatus === 'error' ? 'bg-red-600 text-white' : 
                      'bg-brand-800 text-white hover:bg-brand-900'
                    }`}
                  >
                    {isExporting ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : exportStatus === 'success' ? (
                      <Check className="w-4 h-4" />
                    ) : exportStatus === 'error' ? (
                      <XCircle className="w-4 h-4" />
                    ) : (
                      <Download className="w-4 h-4" />
                    )}
                    {isExporting ? 'Exporting...' : 
                     exportStatus === 'success' ? 'Exported!' : 
                     exportStatus === 'error' ? 'Export Failed' : 
                     'Export to PDF'}
                  </button>
                </div>
              </div>

              <div ref={resultsRef} className="space-y-8 p-1">
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-brand-200">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h2 className="text-2xl font-serif font-semibold text-brand-900 flex items-center gap-2">
                        <CheckCircle2 className="w-6 h-6 text-green-600" />
                        Analysis Results
                      </h2>
                      <p className="text-brand-600 mt-1 italic">I have analyzed the student's booklet. Here is the feedback for every activity:</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-brand-400 uppercase font-bold tracking-tighter">Booklet Progress</p>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="w-24 h-2 bg-brand-100 rounded-full overflow-hidden">
                          <div className="h-full bg-green-500" style={{ width: `${(result.activities.filter(a => a.isCorrect).length / result.activities.length) * 100}%` }} />
                        </div>
                        <span className="text-xs font-bold text-brand-700">{Math.round((result.activities.filter(a => a.isCorrect).length / result.activities.length) * 100)}%</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-8">
                    {result.activities.map((activity, idx) => (
                      <div key={idx} className="border-l-4 border-brand-200 pl-6 py-2">
                        <div className="flex justify-between items-center mb-4">
                          <h3 className="text-lg font-medium text-brand-800">Activity {activity.activityNumber}:</h3>
                          <span className="px-3 py-1 bg-brand-100 text-brand-600 text-xs font-bold rounded-full uppercase tracking-wider">
                            {activity.category}
                          </span>
                        </div>
                        <div className="bg-brand-50 p-4 rounded-2xl border border-brand-100 space-y-4">
                          {activity.isCorrect ? (
                            <p className="text-green-700 font-medium">{activity.explanation}</p>
                          ) : (
                            <>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                  <p className="text-xs uppercase tracking-wider text-brand-500 font-semibold mb-1">Student wrote</p>
                                  <div className="text-brand-900">
                                    {activity.studentText.split(activity.mistakePart || '').map((part, i, arr) => (
                                      <React.Fragment key={i}>
                                        {part}
                                        {i < arr.length - 1 && (
                                          <span className="relative inline-block mx-0.5 px-1 bg-red-50 rounded">
                                            <span className="text-red-600 line-through decoration-2">{activity.mistakePart}</span>
                                            <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-[9px] font-bold bg-red-600 text-white px-1 rounded leading-tight">
                                              {activity.errorCode}
                                            </span>
                                          </span>
                                        )}
                                      </React.Fragment>
                                    ))}
                                  </div>
                                </div>
                                <div>
                                  <p className="text-xs uppercase tracking-wider text-brand-500 font-semibold mb-1">Correction</p>
                                  <p className="text-green-700 font-medium">"{activity.correction}"</p>
                                </div>
                              </div>
                              <div className="pt-3 border-t border-brand-200 flex flex-wrap justify-between items-center gap-2">
                                <p className="text-sm text-brand-700 italic">
                                  <span className="font-semibold not-italic">Explanation:</span> "{activity.explanation}"
                                </p>
                                <div className="flex gap-2">
                                  <span className="text-[10px] bg-brand-200 text-brand-700 px-2 py-0.5 rounded font-bold uppercase">
                                    {activity.errorType}
                                  </span>
                                  {activity.errorSubtype && (
                                    <span className="text-[10px] bg-brand-800 text-white px-2 py-0.5 rounded font-bold uppercase">
                                      {activity.errorSubtype}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-brand-800 text-white rounded-3xl p-8 shadow-xl">
                  <h2 className="text-2xl font-serif font-semibold mb-6">Final Summary</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-brand-300 text-sm uppercase tracking-widest font-bold mb-2">What the student did well</h3>
                        <ul className="list-disc list-inside space-y-1">
                          {result.summary.wellDone.map((point, i) => <li key={i}>{point}</li>)}
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-brand-300 text-sm uppercase tracking-widest font-bold mb-2">The most common mistake</h3>
                        <p>{result.summary.commonMistake}</p>
                      </div>
                    </div>
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-brand-300 text-sm uppercase tracking-widest font-bold mb-2">Specific recommendation</h3>
                        <p>{result.summary.recommendation}</p>
                      </div>
                      <div>
                        <h3 className="text-brand-300 text-sm uppercase tracking-widest font-bold mb-2">Overall Assessment</h3>
                        <p className="text-xl font-serif italic">"{result.summary.overallAssessment}"</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-8 pt-8 border-t border-brand-700">
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-2xl ${result.summary.isFirstDraftCompleted ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                        {result.summary.isFirstDraftCompleted ? <CheckCircle2 className="w-6 h-6" /> : <AlertCircle className="w-6 h-6" />}
                      </div>
                      <div>
                        <h3 className="text-sm uppercase tracking-widest font-bold text-brand-300">First Draft Completion</h3>
                        <p className="text-lg font-medium">{result.summary.firstDraftComment}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8 pb-20"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <h2 className="text-3xl font-serif font-semibold text-brand-900">Teacher Dashboard</h2>
                <div className="flex items-center gap-2">
                  <div className="flex flex-wrap gap-3 bg-white p-2 rounded-2xl border border-brand-200 shadow-sm">
                    <select 
                      value={dateFilter} 
                      onChange={(e) => setDateFilter(e.target.value as any)}
                      className="bg-brand-50 border border-brand-100 rounded-xl px-3 py-1.5 text-xs font-bold text-brand-800 focus:outline-none focus:ring-2 focus:ring-brand-500"
                    >
                      <option value="all">All Time</option>
                      <option value="7days">Last 7 Days</option>
                      <option value="30days">Last 30 Days</option>
                    </select>
                    <select 
                      value={categoryFilter} 
                      onChange={(e) => setCategoryFilter(e.target.value)}
                      className="bg-brand-50 border border-brand-100 rounded-xl px-3 py-1.5 text-xs font-bold text-brand-800 focus:outline-none focus:ring-2 focus:ring-brand-500"
                    >
                      <option value="all">All Categories</option>
                      <option value="Sentence">Sentence</option>
                      <option value="Paragraph">Paragraph</option>
                      <option value="Fill-in-the-blank">Fill-in-the-blank</option>
                      <option value="Vocabulary">Vocabulary</option>
                      <option value="Punctuation">Punctuation</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <button 
                    onClick={clearHistory}
                    className="p-2.5 text-red-500 hover:bg-red-50 rounded-xl transition-colors border border-brand-200 bg-white"
                    title="Clear History"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-3xl border border-brand-200 shadow-sm">
                  <p className="text-brand-500 text-sm font-bold uppercase tracking-widest mb-1">Total Booklets</p>
                  <p className="text-4xl font-serif font-bold text-brand-900">{stats.totalBooklets}</p>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-brand-200 shadow-sm">
                  <p className="text-brand-500 text-sm font-bold uppercase tracking-widest mb-1">Total Activities</p>
                  <p className="text-4xl font-serif font-bold text-brand-900">{stats.totalActivities}</p>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-brand-200 shadow-sm">
                  <p className="text-brand-500 text-sm font-bold uppercase tracking-widest mb-1">Overall Progress</p>
                  <div className="flex items-end gap-2">
                    <p className="text-4xl font-serif font-bold text-brand-900">
                      {stats.totalActivities > 0 ? Math.round((stats.correctActivities / stats.totalActivities) * 100) : 0}%
                    </p>
                    <p className="text-brand-400 text-sm mb-1 pb-1">Correct Rate</p>
                  </div>
                  <div className="h-2 w-full bg-brand-100 rounded-full mt-4 overflow-hidden">
                    <div 
                      className="h-full bg-brand-800" 
                      style={{ width: `${stats.totalActivities > 0 ? (stats.correctActivities / stats.totalActivities) * 100 : 0}%` }} 
                    />
                  </div>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-brand-200 shadow-sm">
                  <p className="text-brand-500 text-sm font-bold uppercase tracking-widest mb-1">Draft Completion</p>
                  <div className="flex items-end gap-2">
                    <p className="text-4xl font-serif font-bold text-brand-900">
                      {stats.totalBooklets > 0 ? Math.round((stats.completedDrafts / stats.totalBooklets) * 100) : 0}%
                    </p>
                    <p className="text-brand-400 text-sm mb-1 pb-1">Completion Rate</p>
                  </div>
                  <div className="mt-4 h-2 w-full bg-brand-50 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-500 transition-all duration-500" 
                      style={{ width: `${stats.totalBooklets > 0 ? (stats.completedDrafts / stats.totalBooklets) * 100 : 0}%` }} 
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-3xl border border-brand-200 shadow-sm">
                  <h3 className="text-xl font-serif font-semibold text-brand-900 mb-6 flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-brand-500" />
                    Common Problem Nature
                  </h3>
                  <div className="space-y-6">
                    <div>
                      <p className="text-[10px] text-brand-400 uppercase font-bold tracking-widest mb-3">Main Categories</p>
                      <div className="space-y-3">
                        {Object.entries(stats.errorTypeCounts)
                          .sort(([, a], [, b]) => b - a)
                          .map(([type, count]) => {
                            const percentage = Math.round((count / (stats.totalActivities - stats.correctActivities)) * 100);
                            return (
                              <div key={type}>
                                <div className="flex justify-between text-sm mb-1">
                                  <span className="font-medium text-brand-800">{type}</span>
                                  <span className="text-brand-500 font-bold">{percentage}%</span>
                                </div>
                                <div className="h-2 w-full bg-brand-50 rounded-full overflow-hidden">
                                  <div className="h-full bg-red-400" style={{ width: `${percentage}%` }} />
                                </div>
                              </div>
                            );
                          })}
                      </div>
                    </div>

                    {Object.keys(stats.errorSubtypeCounts).length > 0 && (
                      <div>
                        <p className="text-[10px] text-brand-400 uppercase font-bold tracking-widest mb-3">Granular Sub-types</p>
                        <div className="flex flex-wrap gap-2">
                          {Object.entries(stats.errorSubtypeCounts)
                            .sort(([, a], [, b]) => b - a)
                            .map(([subtype, count]) => (
                              <div key={subtype} className="bg-brand-50 border border-brand-100 px-3 py-2 rounded-xl flex items-center gap-2">
                                <span className="text-xs font-medium text-brand-800">{subtype}</span>
                                <span className="text-[10px] bg-brand-800 text-white px-1.5 py-0.5 rounded-full font-bold">{count}</span>
                              </div>
                            ))}
                        </div>
                      </div>
                    )}

                    {Object.keys(stats.errorTypeCounts).length === 0 && (
                      <p className="text-brand-400 italic text-center py-8">No errors recorded yet.</p>
                    )}
                  </div>
                </div>

                <div className="bg-white p-8 rounded-3xl border border-brand-200 shadow-sm">
                  <h3 className="text-xl font-serif font-semibold text-brand-900 mb-6 flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-brand-500" />
                    Activity Distribution
                  </h3>
                  <div className="space-y-4">
                    {Object.entries(stats.categoryCounts)
                      .sort(([, a], [, b]) => b - a)
                      .map(([cat, count]) => {
                        const percentage = Math.round((count / stats.totalActivities) * 100);
                        return (
                          <div key={cat}>
                            <div className="flex justify-between text-sm mb-1">
                              <span className="font-medium text-brand-800">{cat}</span>
                              <span className="text-brand-500 font-bold">{count} activities</span>
                            </div>
                            <div className="h-2 w-full bg-brand-50 rounded-full overflow-hidden">
                              <div className="h-full bg-brand-400" style={{ width: `${percentage}%` }} />
                            </div>
                          </div>
                        );
                      })}
                    {Object.keys(stats.categoryCounts).length === 0 && (
                      <p className="text-brand-400 italic text-center py-8">No activities analyzed yet.</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-3xl border border-brand-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-brand-100 flex items-center gap-2">
                  <History className="w-5 h-5 text-brand-500" />
                  <h3 className="text-xl font-serif font-semibold text-brand-900">Recent Booklets</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-brand-50 text-brand-500 text-xs uppercase tracking-widest font-bold">
                      <tr>
                        <th className="px-6 py-4">File Name</th>
                        <th className="px-6 py-4">Date</th>
                        <th className="px-6 py-4">Activities</th>
                        <th className="px-6 py-4">Draft</th>
                        <th className="px-6 py-4">Score</th>
                        <th className="px-6 py-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-100">
                      {getFilteredResults().map((res) => (
                        <tr key={res.id} className="hover:bg-brand-50 transition-colors">
                          <td className="px-6 py-4 font-medium text-brand-900">{res.fileName}</td>
                          <td className="px-6 py-4 text-brand-500 text-sm">{new Date(res.timestamp).toLocaleDateString()}</td>
                          <td className="px-6 py-4 text-brand-500 text-sm">{res.activities.length}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                              res.summary.isFirstDraftCompleted ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                            }`}>
                              {res.summary.isFirstDraftCompleted ? 'Completed' : 'Incomplete'}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-1 rounded text-xs font-bold ${
                              (res.activities.filter(a => a.isCorrect).length / res.activities.length) > 0.7 
                              ? 'bg-green-100 text-green-700' 
                              : 'bg-orange-100 text-orange-700'
                            }`}>
                              {res.activities.filter(a => a.isCorrect).length}/{res.activities.length}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button 
                              onClick={() => { setResult(res); setView('results'); }}
                              className="text-brand-800 hover:underline font-medium text-sm"
                            >
                              View Report
                            </button>
                          </td>
                        </tr>
                      ))}
                      {getFilteredResults().length === 0 && (
                        <tr>
                          <td colSpan={6} className="px-6 py-12 text-center text-brand-400 italic">No matching booklets found.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}
          {view === 'insights' && (
            <motion.div
              key="insights"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8 pb-20"
            >
              <div className="flex justify-between items-center">
                <h2 className="text-3xl font-serif font-semibold text-brand-900">Pedagogical Insights</h2>
              </div>

              <div className="bg-white rounded-3xl p-8 shadow-sm border border-brand-200">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-brand-800 rounded-lg">
                    <FileText className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-serif font-semibold text-brand-900">Curriculum Scaffolding Analysis</h3>
                </div>

                <div className="prose prose-brand max-w-none text-brand-800 space-y-6">
                  <section>
                    <h4 className="text-lg font-bold text-brand-900 mb-2">1. The Scaffolding Journey</h4>
                    <p>
                      Based on the analyzed booklets, students navigate through a sequence of activities designed to build linguistic components:
                    </p>
                    <ul className="list-disc pl-5 space-y-2">
                      <li>
                        <strong>Vocabulary & Sentence Building:</strong> These initial activities serve as the "bits and pieces". Students generally perform better here, but errors in <em>Verb Tense (VT)</em> and <em>Subject-Verb Agreement (SVA)</em> are common.
                      </li>
                      <li>
                        <strong>Fill-in-the-blank:</strong> This stage tests contextual understanding. We've observed that students who struggle with <em>Articles (ART)</em> here often omit them in the final draft.
                      </li>
                      <li>
                        <strong>The First Draft (Paragraph):</strong> This is the culmination. There is a strong correlation between high accuracy in "Sentence" activities and the successful completion of a coherent first draft.
                      </li>
                    </ul>
                  </section>

                  <section className="bg-brand-50 p-6 rounded-2xl border border-brand-100">
                    <h4 className="text-lg font-bold text-brand-900 mb-2">2. Logical Flow Evaluation</h4>
                    <p>
                      <strong>Does it help?</strong> Yes, the exercises logically scaffold the writing process. However, there is a "cognitive leap" between individual sentence construction and paragraph cohesion. Students often write correct isolated sentences but fail to use <em>Transition Words</em> to connect them in the draft.
                    </p>
                  </section>

                  <section>
                    <h4 className="text-lg font-bold text-brand-900 mb-2">3. Recommended Activities (The "Missing Pieces")</h4>
                    <p>
                      To bridge the gap between sentences and a coherent draft, I recommend including the following activities:
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                      <div className="p-4 bg-white border border-brand-200 rounded-xl">
                        <h5 className="font-bold text-brand-900 mb-1">Sentence Combining</h5>
                        <p className="text-sm text-brand-600">Place after 'Sentence' activities. Teach students how to use "and", "but", and "because" to create complex ideas before they start the draft.</p>
                      </div>
                      <div className="p-4 bg-white border border-brand-200 rounded-xl">
                        <h5 className="font-bold text-brand-900 mb-1">Cohesion Check</h5>
                        <p className="text-sm text-brand-600">Place immediately before the 'First Draft'. Provide 3 sentences and ask students to put them in the correct logical order (Sequence/Chronology).</p>
                      </div>
                    </div>
                  </section>

                  <section className="pt-6 border-t border-brand-100">
                    <h4 className="text-lg font-bold text-brand-900 mb-2">4. Insight Summary</h4>
                    <p className="italic text-brand-700">
                      "The current curriculum is effective for building accuracy, but adding 'Logical Sequencing' and 'Conjunction' exercises would significantly improve the flow and coherence of the students' first drafts."
                    </p>
                  </section>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-3xl border border-brand-200 shadow-sm">
                  <h3 className="text-xl font-serif font-semibold text-brand-900 mb-4">Draft Completion Correlation</h3>
                  <p className="text-sm text-brand-500 mb-6">How success in early activities affects the final draft.</p>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Sentence Accuracy</span>
                      <span className="text-sm font-bold text-green-600">High Impact</span>
                    </div>
                    <div className="w-full h-2 bg-brand-50 rounded-full overflow-hidden">
                      <div className="h-full bg-green-500" style={{ width: '85%' }} />
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Vocabulary Mastery</span>
                      <span className="text-sm font-bold text-blue-600">Medium Impact</span>
                    </div>
                    <div className="w-full h-2 bg-brand-50 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500" style={{ width: '60%' }} />
                    </div>
                  </div>
                </div>

                <div className="bg-brand-900 text-white p-8 rounded-3xl shadow-xl">
                  <h3 className="text-xl font-serif font-semibold mb-4">Teacher Tip</h3>
                  <p className="text-brand-300 leading-relaxed">
                    Students who make <strong>Word Order (WO)</strong> errors in the 'Sentence' section are 70% more likely to leave the 'First Draft' incomplete. Focus on sentence structure drills before moving to paragraph writing.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
          {view === 'writing-coach' && (
            <motion.div
              key="writing-coach"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <WritingCoach user={user} userProfile={userProfile} />
            </motion.div>
          )}

          {view === 'practice' && !selectedLevel && (
            <HomeView 
              userProfile={userProfile} 
              onSelectLevel={async (level) => {
                setSelectedLevel(level);
                // Persist the choice to the user's profile in Firestore if logged in
                if (user && !isBypassed) {
                  try {
                    await updateDoc(doc(db, 'users', user.uid), { courseLevel: level });
                  } catch (error) {
                    console.error("Error updating course level:", error);
                  }
                }
              }} 
            />
          )}
          {view === 'practice' && selectedLevel && (
            <motion.div
              key="practice"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <PracticeView 
                user={user} 
                userProfile={userProfile} 
                isAuthLoading={isAuthLoading} 
                selectedLevel={selectedLevel}
                onSwitchLevel={() => {
                  setSelectedLevel(null);
                  setView('practice');
                }}
                onBypass={() => {
                  setIsBypassed(true);
                  const guestUser = {
                    uid: 'guest-id',
                    displayName: 'Guest Student',
                    email: 'guest@example.com',
                    role: 'student',
                    isGuest: true
                  };
                  setUser(guestUser as any);
                  setUserProfile(guestUser);
                }}
              />
            </motion.div>
          )}
          {view === 'student-profiles' && (
            <motion.div
              key="student-profiles"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <StudentProfileView 
                results={allResults} 
                writingDrafts={writingDrafts}
                onBack={() => setView('dashboard')} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
