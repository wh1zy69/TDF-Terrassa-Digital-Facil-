
export type AppView = 
  | 'welcome' 
  | 'login' 
  | 'home' 
  | 'medications' 
  | 'add_medication'
  | 'family' 
  | 'chat' 
  | 'medical_step1' 
  | 'medical_step2' 
  | 'medical_step3' 
  | 'bus' 
  | 'help' 
  | 'settings'
  | 'ajuntament'
  | 'seguretat';

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  picture?: string;
}

export interface Medication {
  id: string;
  userId: string;
  name: string;
  dosage: string;
  time: string;
  status: 'taken' | 'pending';
  imageUrl?: string;
  icon?: string;
}

export interface Contact {
  id: string;
  name: string;
  relation: string;
  imageUrl: string;
  online?: boolean;
}

export interface Message {
  id: string;
  text: string;
  sender: 'me' | 'other';
  time: string;
  status?: 'sent' | 'received' | 'read';
}

export interface AppSettings {
  textSize: 'normal' | 'large' | 'extra';
  contrast: 'normal' | 'high';
}

declare global {
  interface Window {
    google: any;
  }
}
