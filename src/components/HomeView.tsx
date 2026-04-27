import React from 'react';
import { motion } from 'motion/react';
import { Book, GraduationCap, ArrowRight, Sparkles, BookOpen, Clock } from 'lucide-react';
import { CourseLevel } from '../types';

interface HomeViewProps {
  onSelectLevel: (level: CourseLevel) => void;
  userProfile?: any;
}

const HomeView: React.FC<HomeViewProps> = ({ onSelectLevel, userProfile }) => {
  return (
    <div className="max-w-6xl mx-auto py-12 px-4">
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-passion-50 text-passion-600 text-xs font-black uppercase tracking-widest mb-6 border border-passion-100"
        >
          <Sparkles className="w-4 h-4" />
          Powered by Gemini AI
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-6xl font-black text-gray-900 mb-6 tracking-tight"
        >
          Master Your <span className="text-passion-600">English Journey</span>
        </motion.h1>
        
        <p className="text-xl text-gray-500 max-w-2xl mx-auto font-medium leading-relaxed">
          Select your course level to access customized lessons, real-time AI feedback, and professional writing tools.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {/* ELPR 120 Card */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          whileHover={{ y: -5 }}
          onClick={() => onSelectLevel('ELPR 120')}
          className="glass-card rounded-[2.5rem] p-10 cursor-pointer group border-2 border-transparent hover:border-passion-500 transition-all shadow-xl hover:shadow-2xl shadow-gray-200/50"
        >
          <div className="w-16 h-16 rounded-3xl bg-passion-50 flex items-center justify-center mb-8 group-hover:passion-gradient transition-all">
            <Book className="w-8 h-8 text-passion-600 group-hover:text-white" />
          </div>
          <h2 className="text-3xl font-black text-gray-900 mb-4 tracking-tight">ELPR 120</h2>
          <p className="text-[10px] font-black text-passion-600 uppercase tracking-[0.2em] mb-6">Elementary English</p>
          
          <ul className="space-y-4 mb-8">
            {[
              '12 Comprehensive Grammar Units',
              'Integrated 4-Skill Practice',
              'Thematic Vocabulary Mastery',
              'Instant AI Sentence Feedback'
            ].map((feature, i) => (
              <li key={i} className="flex items-center gap-3 text-gray-600 font-medium">
                <div className="w-1.5 h-1.5 rounded-full bg-passion-400" />
                {feature}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 text-passion-600 font-black text-xs uppercase tracking-widest group-hover:gap-4 transition-all">
            Begin Practice <ArrowRight className="w-4 h-4" />
          </div>
        </motion.div>

        {/* ELPR 220 Card */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          whileHover={{ y: -5 }}
          onClick={() => onSelectLevel('ELPR 220')}
          className="glass-card rounded-[2.5rem] p-10 cursor-pointer group border-2 border-transparent hover:border-energy-500 transition-all shadow-xl hover:shadow-2xl shadow-gray-200/50"
        >
          <div className="w-16 h-16 rounded-3xl bg-energy-50 flex items-center justify-center mb-8 group-hover:bg-energy-500 transition-all">
            <GraduationCap className="w-8 h-8 text-energy-600 group-hover:text-white" />
          </div>
          <h2 className="text-3xl font-black text-gray-900 mb-4 tracking-tight">ELPR 220</h2>
          <p className="text-[10px] font-black text-energy-600 uppercase tracking-[0.2em] mb-6">Academic Writing</p>
          
          <ul className="space-y-4 mb-8">
            {[
              '12 Academic Essay Modules',
              'Thesis & Structure Coaching',
              'Advanced AI Draft Analysis',
              'Class-Specific Progress Tracking'
            ].map((feature, i) => (
              <li key={i} className="flex items-center gap-3 text-gray-600 font-medium">
                <div className="w-1.5 h-1.5 rounded-full bg-energy-400" />
                {feature}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 text-energy-600 font-black text-xs uppercase tracking-widest group-hover:gap-4 transition-all">
            Start Writing <ArrowRight className="w-4 h-4" />
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-20 p-8 rounded-[2rem] bg-gray-50 border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-8"
      >
        <div className="flex items-center gap-6">
          <div className="p-4 rounded-2xl bg-white shadow-sm">
            <BookOpen className="w-8 h-8 text-gray-400" />
          </div>
          <div>
            <h3 className="text-lg font-black text-gray-900 uppercase tracking-tight">Academic Resources</h3>
            <p className="text-gray-500 font-medium">Access your personal library of templates and materials.</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="p-4 rounded-2xl bg-white shadow-sm">
            <Clock className="w-8 h-8 text-gray-400" />
          </div>
          <div>
            <h3 className="text-lg font-black text-gray-900 uppercase tracking-tight">Course Schedule</h3>
            <p className="text-gray-500 font-medium">Track your section times and upcoming deadlines.</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default HomeView;
