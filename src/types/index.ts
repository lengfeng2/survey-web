export enum QuestionType {
  TEXT = 'text',
  SINGLE_CHOICE = 'single_choice',
  MULTIPLE_CHOICE = 'multiple_choice',
  RATING = 'rating',
  DROPDOWN = 'dropdown',
  DATE = 'date',
  TIME = 'time',
  FILE = 'file',
  MATRIX = 'matrix',
  SCALE = 'scale'
}

export interface QuestionOption {
  id: string;
  text: string;
  score?: number;
}

export interface Question {
  id: string;
  type: QuestionType;
  title: string;
  description?: string;
  required: boolean;
  options?: QuestionOption[];
  minRating?: number;
  maxRating?: number;
  minScore?: number;
  maxScore?: number;
  rows?: string[];
  columns?: string[];
  placeholder?: string;
}

export interface Theme {
  id: string;
  name: string;
  className: string;
  primaryColor: string;
  backgroundColor: string;
}

export interface ScoringRule {
  id: string;
  name: string;
  description: string;
  minScore: number;
  maxScore: number;
  result: string;
}

export interface Survey {
  id: string;
  title: string;
  description: string;
  theme: Theme;
  questions: Question[];
  scoringRules: ScoringRule[];
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
  shareLink?: string;
}

export interface SurveyAnswer {
  questionId: string;
  answer: string | string[] | number;
}

export interface SurveyResponse {
  id: string;
  surveyId: string;
  answers: SurveyAnswer[];
  totalScore?: number;
  result?: string;
  submittedAt: string;
}

export interface SurveyTemplate {
  id: string;
  title: string;
  description: string;
  category: string;
  thumbnail: string;
  survey: Omit<Survey, 'id' | 'createdAt' | 'updatedAt' | 'isPublished'>;
}
