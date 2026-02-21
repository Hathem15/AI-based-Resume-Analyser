export interface User {
  id: number;
  name: string;
  email: string;
}

export interface ResumeAnalysis {
  score: number;
  skills: string[];
  experience: {
    role: string;
    company: string;
    duration: string;
    highlights: string[];
  }[];
  redFlags: string[];
  improvements: string[];
}

export interface Resume {
  id: number;
  user_id: number;
  content: string;
  analysis: ResumeAnalysis;
  score: number;
  created_at: string;
}

export interface RoadmapPhase {
  title: string;
  skills: string[];
  projects: string[];
  resources: string[];
  timeline: string;
}

export interface Roadmap {
  id: number;
  user_id: number;
  target_role: string;
  content: {
    phases: RoadmapPhase[];
    trendingSkills: string[];
  };
  created_at: string;
}

export interface JobMatch {
  matchScore: number;
  matchingSkills: string[];
  missingSkills: string[];
  alignmentFeedback: string;
  optimizationTips: string[];
}

export interface InterviewQuestion {
  question: string;
  type: string;
  hint: string;
}
