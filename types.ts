
export enum Theme {
  MOBILE = 'Κινητή',
  INTERNET = 'Internet & Fiber',
  TV = 'Vodafone TV',
  DEVICES = 'Συσκευές',
  BUSINESS = 'Business',
  OFFERS = 'Προσφορές'
}

export type Language = 'en' | 'el' | 'ro';

export interface Question {
  id: string;
  theme: Theme;
  text: string;
  options: string[];
  correctAnswer: string;
}

export interface QuizSession {
  theme: Theme;
  questions: Question[];
  currentQuestionIndex: number;
  score: number;
  startTime: number;
  history: {
    questionId: string;
    isCorrect: boolean;
    timeTaken: number;
    points: number;
  }[];
}

export interface User {
  email: string;
  nickname: string;
  profileImageUrl: string;
  totalPoints: number;
  quizzesPlayed: number;
  role: 'admin' | 'player';
  language: Language;
}

export interface Reaction {
  singer: string;
  imageUrl: string;
  messages: {
    el: string;
    ro: string;
    en: string;
  };
}
