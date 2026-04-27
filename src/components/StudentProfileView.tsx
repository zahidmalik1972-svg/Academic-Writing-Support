import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, ChevronRight, Calendar, FileText, AlertCircle, TrendingUp, TrendingDown, Minus, ArrowLeft, Search, Filter, History, CheckCircle2, Sparkles } from 'lucide-react';
import { AnalysisResult, WritingDraftFeedback } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface StudentProfileViewProps {
  results: AnalysisResult[];
  writingDrafts?: any[]; // For academic drafts
  onBack?: () => void;
}

export default function StudentProfileView({ results, writingDrafts = [], onBack }: StudentProfileViewProps) {
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Group results by student
  const students = useMemo(() => {
    const grouped: Record<string, { booklets: AnalysisResult[], drafts: any[] }> = {};
    
    results.forEach(res => {
      const name = res.studentName || 'Unknown Student';
      if (!grouped[name]) grouped[name] = { booklets: [], drafts: [] };
      grouped[name].booklets.push(res);
    });

    writingDrafts.forEach(draft => {
      const name = draft.studentName || 'Unknown Student';
      if (!grouped[name]) grouped[name] = { booklets: [], drafts: [] };
      grouped[name].drafts.push(draft);
    });

    // Sort results for each student by timestamp
    Object.keys(grouped).forEach(name => {
      grouped[name].booklets.sort((a, b) => b.timestamp - a.timestamp);
      grouped[name].drafts.sort((a, b) => {
        const timeA = a.timestamp?.seconds ? a.timestamp.seconds * 1000 : a.timestamp;
        const timeB = b.timestamp?.seconds ? b.timestamp.seconds * 1000 : b.timestamp;
        return (timeB || 0) - (timeA || 0);
      });
    });

    return grouped;
  }, [results, writingDrafts]);

  const filteredStudentNames = useMemo(() => {
    return Object.keys(students).filter(name => 
      name.toLowerCase().includes(searchTerm.toLowerCase())
    ).sort();
  }, [students, searchTerm]);

  const studentDetails = useMemo(() => {
    if (!selectedStudent || !students[selectedStudent]) return null;

    const studentData = students[selectedStudent];
    const studentBooklets = [...studentData.booklets].sort((a, b) => a.timestamp - b.timestamp);
    
    // Calculate progress data
    const progressData = studentBooklets.map(res => {
      const total = res.activities.length;
      const correct = res.activities.filter(a => a.isCorrect).length;
      const score = total > 0 ? (correct / total) * 100 : 0;
      return {
        date: new Date(res.timestamp).toLocaleDateString(),
        score: Math.round(score),
        fileName: res.fileName
      };
    });

    // Calculate common mistakes
    const errorSubtypes: Record<string, number> = {};
    studentBooklets.forEach(res => {
      res.activities.forEach(act => {
        if (!act.isCorrect && act.errorSubtype) {
          errorSubtypes[act.errorSubtype] = (errorSubtypes[act.errorSubtype] || 0) + 1;
        }
      });
    });

    const commonMistakes = Object.entries(errorSubtypes)
      .map(([type, count]) => ({ type, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    // Calculate trend
    let trend: 'up' | 'down' | 'stable' = 'stable';
    if (progressData.length >= 2) {
      const last = progressData[progressData.length - 1].score;
      const prev = progressData[progressData.length - 2].score;
      if (last > prev + 5) trend = 'up';
      else if (last < prev - 5) trend = 'down';
    }

    const latestActivity = Math.max(
      ...studentBooklets.map(b => b.timestamp),
      ...studentData.drafts.map(d => (d.timestamp?.seconds ? d.timestamp.seconds * 1000 : d.timestamp || 0))
    );

    return {
      name: selectedStudent,
      booklets: studentData.booklets,
      drafts: studentData.drafts,
      progressData,
      commonMistakes,
      trend,
      totalItems: studentData.booklets.length + studentData.drafts.length,
      averageScore: progressData.length > 0 ? Math.round(progressData.reduce((acc, curr) => acc + curr.score, 0) / progressData.length) : 0,
      lastActive: latestActivity
    };
  }, [selectedStudent, students]);

  if (selectedStudent && studentDetails) {
    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="space-y-6 pb-20"
      >
        <button 
          onClick={() => setSelectedStudent(null)}
          className="flex items-center gap-2 text-brand-600 hover:text-brand-800 transition-colors font-medium border border-brand-100 bg-white px-4 py-2 rounded-xl"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Students
        </button>

        <div className="bg-white rounded-3xl p-8 shadow-sm border border-brand-200">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-brand-100 rounded-2xl flex items-center justify-center text-brand-800">
                <User className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-3xl font-serif font-semibold text-brand-900">{studentDetails.name}</h2>
                <p className="text-brand-500">{studentDetails.totalItems} records available</p>
              </div>
            </div>
            <div className="flex gap-4">
              {studentDetails.progressData.length > 0 && (
                <div className="bg-brand-50 px-6 py-3 rounded-2xl border border-brand-100 text-center">
                  <p className="text-xs font-bold text-brand-400 uppercase tracking-widest mb-1">Avg. Practice</p>
                  <p className="text-2xl font-serif font-bold text-brand-900">{studentDetails.averageScore}%</p>
                </div>
              )}
              <div className="bg-brand-50 px-6 py-3 rounded-2xl border border-brand-100 text-center">
                <p className="text-xs font-bold text-brand-400 uppercase tracking-widest mb-1">Trend</p>
                <div className="flex items-center justify-center gap-1">
                  {studentDetails.trend === 'up' && <TrendingUp className="w-6 h-6 text-green-600" />}
                  {studentDetails.trend === 'down' && <TrendingDown className="w-6 h-6 text-red-600" />}
                  {studentDetails.trend === 'stable' && <Minus className="w-6 h-6 text-brand-400" />}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Progress Chart */}
            <div className="space-y-4">
              <h3 className="text-lg font-serif font-semibold text-brand-900 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-brand-600" />
                Practice Progress
              </h3>
              <div className="h-64 w-full bg-brand-50/50 rounded-2xl p-4 border border-brand-100">
                {studentDetails.progressData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={studentDetails.progressData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#b2dfdf" />
                      <XAxis dataKey="date" hide />
                      <YAxis domain={[0, 100]} hide />
                      <Tooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', backgroundColor: '#f0f9f9' }}
                        labelStyle={{ fontWeight: 'bold', color: '#004d40' }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="score" 
                        stroke="#00796b" 
                        strokeWidth={3} 
                        dot={{ r: 6, fill: '#00796b', strokeWidth: 2, stroke: '#fff' }}
                        activeDot={{ r: 8 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex items-center justify-center text-brand-300 italic">No practice data available for chart</div>
                )}
              </div>
            </div>

            {/* Common Mistakes */}
            <div className="space-y-4">
              <h3 className="text-lg font-serif font-semibold text-brand-900 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-red-500" />
                Common Mistakes
              </h3>
              <div className="space-y-3 prose prose-sm max-w-none">
                {studentDetails.commonMistakes.length > 0 ? (
                  studentDetails.commonMistakes.map((mistake, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 bg-brand-50 rounded-2xl border border-brand-100">
                      <span className="font-medium text-brand-800">{mistake.type}</span>
                      <span className="px-3 py-1 bg-white rounded-full text-xs font-bold text-brand-600 border border-brand-200">
                        {mistake.count} occurrences
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-brand-500 italic p-4">No mistakes recorded from booklets yet.</p>
                )}
              </div>
            </div>
          </div>

          {/* Academic Drafts Section */}
          {studentDetails.drafts.length > 0 && (
            <div className="mt-12 space-y-6">
              <h3 className="text-xl font-serif font-semibold text-brand-900 flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-energy-500" />
                Academic Writing History (ELPR 220)
              </h3>
              <div className="space-y-4">
                {studentDetails.drafts.map((draft, i) => (
                  <div key={i} className="bg-energy-50/30 rounded-[2rem] p-8 border border-energy-100">
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-energy-500 text-white rounded-lg">
                          <FileText className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-bold text-brand-900">Draft Analysis</h4>
                          <p className="text-xs text-brand-500">
                            {draft.timestamp?.seconds ? new Date(draft.timestamp.seconds * 1000).toLocaleDateString() : 'Recent'}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                         <span className="text-[10px] font-black text-energy-600 bg-white px-3 py-1 rounded-full border border-energy-100 uppercase tracking-widest">
                           {draft.courseLevel || 'ELPR 220'}
                         </span>
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-8">
                       <div className="space-y-4">
                          <div>
                            <p className="text-[10px] font-black text-brand-400 uppercase tracking-widest mb-1">Student Draft Preview</p>
                            <p className="text-sm text-brand-700 bg-white/50 p-4 rounded-xl border border-brand-50 line-clamp-4 italic">
                              "{draft.draftText}"
                            </p>
                          </div>
                          <div>
                             <p className="text-[10px] font-black text-brand-400 uppercase tracking-widest mb-1">Overall Assessment</p>
                             <p className="text-sm font-medium text-brand-800">{draft.analysis?.overallAssessment}</p>
                          </div>
                       </div>
                       <div className="space-y-4">
                          <p className="text-[10px] font-black text-brand-400 uppercase tracking-widest mb-1">Key Suggestions</p>
                          <ul className="space-y-2">
                             {draft.analysis?.suggestions?.slice(0, 3).map((s: string, idx: number) => (
                               <li key={idx} className="text-xs text-brand-700 flex gap-2">
                                 <span className="text-energy-500 font-bold">•</span>
                                 {s}
                               </li>
                             ))}
                          </ul>
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Booklet Analysis Section */}
          {studentDetails.booklets.length > 0 && (
            <div className="mt-12 space-y-6">
              <h3 className="text-xl font-serif font-semibold text-brand-900 flex items-center gap-3">
                <History className="w-6 h-6 text-brand-500" />
                Booklet History (ELPR 120)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {studentDetails.booklets.map((res) => (
                  <div key={res.id} className="p-6 bg-white rounded-3xl border border-brand-200 hover:border-brand-400 transition-all group shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-2">
                        <div className="p-2 bg-brand-50 rounded-lg group-hover:bg-brand-100 transition-colors">
                          <FileText className="w-5 h-5 text-brand-400" />
                        </div>
                        <span className="font-bold text-brand-900 truncate max-w-[150px]">{res.fileName}</span>
                      </div>
                      <span className="text-xs font-medium text-brand-400 bg-brand-50 px-2 py-1 rounded-lg">
                        {new Date(res.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-auto">
                      <div className="flex gap-1.5">
                        {res.activities.slice(0, 8).map((a, i) => (
                          <div key={i} className={`w-2.5 h-2.5 rounded-full ${a.isCorrect ? 'bg-green-400' : 'bg-red-400'} shadow-sm`} />
                        ))}
                        {res.activities.length > 8 && <span className="text-[10px] font-bold text-brand-400">+{res.activities.length - 8}</span>}
                      </div>
                      <div className="text-xs font-black text-brand-800 uppercase tracking-widest">
                        {res.activities.filter(a => a.isCorrect).length}/{res.activities.length} Correct
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-serif font-semibold text-brand-900 mb-2">Student Profiles</h2>
          <p className="text-brand-500">Track individual student performance and progress.</p>
        </div>
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-400" />
          <input
            type="text"
            placeholder="Search students..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-brand-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all text-sm font-medium"
          />
        </div>
      </div>

      {filteredStudentNames.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStudentNames.map((name) => {
            const studentData = students[name];
            const avgScore = studentData.booklets.length > 0 ? Math.round(studentData.booklets.reduce((acc, res) => {
              const score = res.activities.length > 0 ? (res.activities.filter(a => a.isCorrect).length / res.activities.length) * 100 : 0;
              return acc + score;
            }, 0) / studentData.booklets.length) : 0;

            const latestTimestamp = Math.max(
              ...studentData.booklets.map(b => b.timestamp),
              ...studentData.drafts.map(d => (d.timestamp?.seconds ? d.timestamp.seconds * 1000 : d.timestamp || 0))
            );

            return (
              <motion.div
                key={name}
                whileHover={{ y: -4 }}
                onClick={() => setSelectedStudent(name)}
                className="bg-white p-6 rounded-3xl border border-brand-200 shadow-sm hover:shadow-md transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-brand-100 rounded-xl flex items-center justify-center text-brand-800 group-hover:bg-brand-800 group-hover:text-white transition-colors shadow-inner">
                    <User className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-serif font-semibold text-brand-900 truncate">{name}</h3>
                    <p className="text-[10px] font-bold text-brand-400 uppercase tracking-widest">
                      Last Active: {latestTimestamp > 0 ? new Date(latestTimestamp).toLocaleDateString() : 'Never'}
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-brand-300 group-hover:text-brand-800 transition-colors" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-brand-50 p-3 rounded-2xl text-center">
                    <p className="text-[10px] font-bold text-brand-400 uppercase tracking-widest mb-1">Records</p>
                    <p className="text-xl font-serif font-bold text-brand-900">{studentData.booklets.length + studentData.drafts.length}</p>
                  </div>
                  <div className="bg-brand-50 p-3 rounded-2xl text-center">
                    <p className="text-[10px] font-bold text-brand-400 uppercase tracking-widest mb-1">Practice Avg</p>
                    <p className="text-xl font-serif font-bold text-brand-900">{avgScore}%</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-12 text-center border border-brand-200">
          <div className="w-16 h-16 bg-brand-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <User className="w-8 h-8 text-brand-300" />
          </div>
          <h3 className="text-xl font-serif font-semibold text-brand-900 mb-2">No students found</h3>
          <p className="text-brand-500">
            {searchTerm ? `No students match "${searchTerm}"` : "Analyze some booklets or drafts to see student profiles here."}
          </p>
        </div>
      )}
    </motion.div>
  );
}
