
export enum AppScreen {
  HOME = 'HOME',
  LIBRARY = 'LIBRARY',
  BOOK_DETAIL = 'BOOK_DETAIL',
  CHAPTER_DETAIL = 'CHAPTER_DETAIL',
  TIME_SCALE = 'TIME_SCALE',
  QUIZ = 'QUIZ',
  NOTES = 'NOTES',
  CONCEPT_DOCS = 'CONCEPT_DOCS'
}

export interface InfographicIdea {
  title: string;
  description: string;
  elements: string[];
  labels?: string[];
  visualFlow?: string[];
  teachingCaptions?: string[];
}

export interface ChapterSection {
  subtitle: string;
  content: string;
  bulletPoints?: string[];
  subChapters?: string[];
}

export interface ChapterContent {
  id: string;
  title: string;
  summary: string;
  sections: ChapterSection[];
  advancedNotes?: string;
  imageSuggestions?: string[];
  infographic?: InfographicIdea;
}

export interface Book {
  id: string;
  title: string;
  shortDesc: string;
  color: string;
  icon: string;
  chapters: ChapterContent[];
}

export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}
