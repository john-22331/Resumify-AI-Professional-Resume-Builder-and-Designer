
export interface ResumeData {
  profileImage?: string; // Base64 string
  fullName: string;
  jobTitle: string;
  contact: {
    email?: string;
    phone?: string;
    linkedin?: string;
    location?: string;
    website?: string;
  };
  summary: string;
  experience: {
    company: string;
    position: string;
    startDate: string;
    endDate: string;
    highlights: string[];
  }[];
  education: {
    institution: string;
    degree: string;
    startDate: string;
    endDate: string;
  }[];
  skills: string[];
  languages: {
    language: string;
    proficiency?: string;
  }[];
  projects: {
    name: string;
    description: string;
    link?: string;
    technologies?: string[];
  }[];
  certifications: {
    name: string;
    issuer?: string;
    date: string;
  }[];
  customSections?: {
    title: string;
    items: {
      name: string;
      context?: string; // e.g. "Fluent" for languages, or Organization for volunteering
      date?: string;
      description?: string;
    }[];
  }[];
  warnings?: string[];
  orderedSections?: string[]; // Array of section keys defining render order
}

export interface CoverLetterData {
  recipient: {
    name?: string;
    title?: string;
    company: string;
    address?: string;
  };
  date: string;
  subject?: string;
  greeting: string;
  paragraphs: string[];
  signOff: string;
}

export interface ATSAnalysis {
  score: number;
  missingKeywords: string[];
  suggestions: string[];
}

export type ThemeType = 'modern' | 'classic' | 'minimal' | 'sidebar' | 'executive' | 'creative' | 'tech' | 'swiss';
export type AccentColor = 'blue' | 'emerald' | 'slate' | 'rose' | 'indigo';
export type FontFamily = 'inter' | 'roboto' | 'opensans' | 'merriweather' | 'playfair' | 'lora';

export type LLMProvider = 
  | 'gemini' 
  | 'openai' 
  | 'claude' 
  | 'groq' 
  | 'cohere' 
  | 'mistral' 
  | 'huggingface' 
  | 'together' 
  | 'replicate' 
  | 'azure' 
  | 'perplexity' 
  | 'fireworks' 
  | 'octoai' 
  | 'alephalpha'
  | 'openrouter';

export const INITIAL_RESUME_DATA: ResumeData = {
  fullName: "Your Name",
  jobTitle: "Professional Title",
  contact: {
    email: "email@example.com",
    phone: "(555) 123-4567",
    location: "City, State"
  },
  summary: "A brief professional summary will appear here once you paste your resume text.",
  experience: [],
  education: [],
  skills: [],
  languages: [],
  projects: [],
  certifications: [],
  customSections: [],
  warnings: [],
  orderedSections: ["summary", "experience", "education", "skills", "languages", "projects", "certifications", "custom"]
};

declare global {
  interface Window {
    adsbygoogle: any[];
  }
}
