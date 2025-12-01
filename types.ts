export enum EnglishLevel {
  Beginner = 'Beginner (A1-A2)',
  Intermediate = 'Intermediate (B1-B2)',
  Advanced = 'Advanced (C1-C2)',
}

export enum LearningGoal {
  Travel = 'Travel & Tourism',
  Business = 'Business & Career',
  Academic = 'Academic & Exams',
  Casual = 'Casual Conversation',
  Culture = 'Pop Culture & Media'
}

export interface UserProfile {
  name: string;
  level: EnglishLevel;
  goals: LearningGoal[];
  topics: string; // Comma separated interests
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export enum AppView {
  Onboarding = 'onboarding',
  Dashboard = 'dashboard',
  Tutor = 'tutor',
  Pronunciation = 'pronunciation',
  Exams = 'exams'
}