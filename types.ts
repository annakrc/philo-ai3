
export enum AppTab {
  AGORA = 'agora',
  IDENTIFIER = 'identifier',
  LIBRARY = 'library',
  STUDIO = 'studio',
  CHAT = 'chat',
  VIDEO = 'video',
  LIVE = 'live'
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface QuoteResult {
  philosopher: string;
  context: string;
  sources: GroundingSource[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface GeneratedImage {
  url: string;
  prompt: string;
  timestamp: number;
}
