export interface Attachment {
  id: string;
  data: string; // base64
  mimeType: string;
  type: 'image' | 'video';
}

export interface Scene {
  id: string;
  order: number;
  prompt: string;
  visualPrompt: string;
  status: 'idle' | 'generating' | 'completed' | 'failed';
  videoUrl?: string;
  error?: string;
  referenceImages?: string[]; // base64 strings
}

export interface StoryProject {
  id: string;
  title: string;
  description: string;
  style: string;
  scenes: Scene[];
  isProcessing: boolean;
  attachments: Attachment[];
}

export interface User {
  id: string;
  nickname: string;
  avatar: string;
  bio: string;
  level: 'Creator' | 'Professional' | 'Administrator';
}

export interface SocialPost {
  id: string;
  author: string;
  avatar: string;
  title: string;
  mediaUrl: string;
  mediaType: 'video' | 'image';
  likes: number;
  comments: number;
  timestamp: string;
  hashtags: string[];
}

export interface Group {
  id: string;
  name: string;
  members: number;
  description: string;
  icon: string;
  category: string;
}

export interface PrivateChat {
  id: string;
  user: User;
  lastMessage: string;
  unread: number;
}

export interface PrivateMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
}

export type AppLanguage = 'pt-BR' | 'en-US' | 'ja-JP' | 'fr-FR' | 'es-ES';

declare global {
  // Define AIStudio interface globally to match environment and avoid type conflicts
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }

  // Removed readonly to match existing environment declarations and ensuring consistency
  interface Window {
    aistudio: AIStudio;
  }
}