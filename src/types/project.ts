export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  github?: string;
  liveUrl?: string;
}

export interface CaseStudy {
  problem: string;
  solution: string;
  architecture: string[];
  features: string[];
  challenges: string[];
  testing: string[];
  futureImprovements: string[];
}