export interface Project {
  title: string;
  category: 'gamma' | 'js' | 'html' | 'json' | 'expo' | 'notebooklm' | 'python' | 'google_ai_studio';
  description: string;
  link: string;
  qrCodeData?: string; // If present, can show QR Code modal
  isCodeLink?: boolean;
}

export interface Course {
  id: string;
  name: string;
  duration: string;
  careerPath: string;
  modules: string[];
  description: string;
}
