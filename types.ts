export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface DailyLog {
  id: string;
  date: string;
  weight?: number;
  waterIntake: number; // in glasses (250ml)
  sleepHours: number;
  mood: 'great' | 'okay' | 'tired' | 'anxious';
  symptoms: string[]; // e.g., "nausea", "no appetite"
  skincareDone: boolean;
}

export enum View {
  DASHBOARD = 'DASHBOARD',
  CHAT = 'CHAT',
  TIPS = 'TIPS',
  PROFILE = 'PROFILE'
}

export interface UserProfile {
  name: string;
  startWeight: number;
  currentWeight: number;
  targetWeight: number;
  medicationDay: string; // e.g., "Friday" (injection day)
}