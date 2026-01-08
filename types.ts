
export enum MessageRole {
  USER = 'user',
  MODEL = 'model',
  SYSTEM = 'system'
}

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: number;
  type?: 'text' | 'image';
  imageUrl?: string;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  createdAt: number;
}

export enum AppScreen {
  HOME = 'home',
  HISTORY = 'history',
  SETTINGS = 'settings',
  HELP = 'help'
}

export interface Task {
  id: string;
  label: string;
  icon: string;
  desc: string;
  color: string;
  placeholder: string;
}
