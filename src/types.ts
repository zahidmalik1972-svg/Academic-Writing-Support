export type CourseLevel = 'ELPR 120' | 'ELPR 220';
export type ClassTimeSlot = '11:00 AM – 12:20 PM' | '1:00 – 2:20 PM' | '2:30 – 3:50 PM' | 'None';

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  role: 'student' | 'teacher' | 'admin';
  courseLevel?: CourseLevel;
  classTime?: ClassTimeSlot;
  createdAt: string;
}

export interface WritingDraftFeedback {
  id: string;
  timestamp: number;
  studentId: string;
  studentName: string;
  draftText: string;
  fileName?: string;
  analysis: {
    structure: string;
    thesisClarity: string;
    topicSentences: string;
    cohesion: string;
    grammarWordChoice: string;
    suggestions: string[];
    overallAssessment: string;
  };
}

export type ActivityCategory = 'Sentence' | 'Paragraph' | 'Fill-in-the-blank' | 'Vocabulary' | 'Punctuation' | 'Other' | 'Listening' | 'Reading' | 'Speaking';

export interface SpeakingSession {
  id: string;
  uid: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  topic: string;
  transcript: string;
  feedback: {
    fluency: number;
    vocabulary: number;
    grammar: number;
    overall: string;
    suggestions: string[];
  };
  duration: number; // in seconds
  timestamp: number;
}

export interface Exercise {
  id: string;
  category: string;
  question: string;
  options?: string[];
  wordBank?: string[];
  correctAnswer: string;
  explanation: string;
  type: 'multiple-choice' | 'text' | 'matching' | 'fill-in-the-blank' | 'click-and-drop';
  matchingPairs?: { left: string; right: string }[];
  passage?: string; // For textual analysis
  questionText?: string; // For fill-in-the-blank with [blank]
}

export interface PracticeUnit {
  id: string;
  level?: CourseLevel;
  title: string;
  description: string;
  exercises: Exercise[];
  writingPrompt?: string;
  topicExplanations?: Record<string, { title: string; content: string; prompt?: string }>;
  lessonContent?: {
    type: 'listening' | 'reading';
    passage: string;
    vocabulary: { word: string; definition: string }[];
    warmUp: string[];
    learningStyleActivities: {
      visual?: string;
      auditory?: string;
      kinesthetic?: string;
    };
  };
}

export interface ActivityAnalysis {
  activityNumber: number;
  category: ActivityCategory;
  studentText: string;
  correction: string;
  explanation: string;
  isCorrect: boolean;
  errorType: 'Spelling' | 'Grammar' | 'Punctuation' | 'Word Order' | 'Vocabulary' | 'None';
  errorSubtype?: string;
  mistakePart?: string; // The specific word or phrase that is wrong
  errorCode?: string;   // Short symbol like SP, VT, SVA
}

export interface AnalysisResult {
  id: string;
  timestamp: number;
  fileName: string;
  studentName: string;
  activities: ActivityAnalysis[];
  summary: {
    wellDone: string[];
    commonMistake: string;
    recommendation: string;
    overallAssessment: string;
    isFirstDraftCompleted: boolean;
    firstDraftComment: string;
  };
}

export interface GlobalStats {
  totalBooklets: number;
  totalActivities: number;
  correctActivities: number;
  completedDrafts: number;
  errorTypeCounts: Record<string, number>;
  errorSubtypeCounts: Record<string, number>;
  categoryCounts: Record<string, number>;
}

export interface PracticeWritingFeedback {
  overallScore: number;
  feedback: string;
  strengths: string[];
  weaknesses: string[];
  corrections: {
    original: string;
    corrected: string;
    explanation: string;
    errorType: 'Spelling' | 'Grammar' | 'Punctuation' | 'Word Order' | 'Vocabulary' | 'Other';
    mistakePart: string; // The specific word or phrase that is wrong
  }[];
}
