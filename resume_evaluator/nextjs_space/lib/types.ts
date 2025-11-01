
export interface EvaluationCriteria {
  formattingGrade: string;
  contentGrade: string;
  atsGrade: string;
  grammarGrade: string;
  completenessGrade: string;
  industryGrade: string;
}

export interface SectionAnalysis {
  section: string;
  grade: string;
  feedback: string;
  suggestions: string[];
}

export interface ResumeEvaluation {
  id?: string;
  overallGrade: string;
  overallScore: number;
  criteria: EvaluationCriteria;
  sectionBreakdown: SectionAnalysis[];
  recommendations: string[];
  strengths: string[];
  weaknesses: string[];
  resumeText: string;
  createdAt?: Date;
}

export interface EvaluationResponse {
  status: 'processing' | 'completed' | 'error';
  message?: string;
  result?: ResumeEvaluation;
  progress?: number;
}

export interface SampleResume {
  id: string;
  title: string;
  industry: string;
  level: string;
  description: string;
  content: string;
}

export const GRADE_DESCRIPTIONS = {
  'A': 'Excellent - Exceeds expectations',
  'B': 'Good - Meets most requirements well',
  'C': 'Average - Adequate but needs improvement',
  'D': 'Below Average - Significant issues need addressing',
  'F': 'Failing - Major overhaul required'
};

export const EVALUATION_CRITERIA_NAMES = {
  formattingGrade: 'Formatting & Structure',
  contentGrade: 'Content Quality',
  atsGrade: 'ATS Compatibility',
  grammarGrade: 'Grammar & Language',
  completenessGrade: 'Completeness',
  industryGrade: 'Industry Standards'
};
