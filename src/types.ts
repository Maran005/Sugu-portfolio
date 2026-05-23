export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface SkillItem {
  name: string;
  level: "Expert" | "Advanced" | "Intermediate";
  category: "AI & LLM" | "Development" | "Tools & Platforms";
}

export interface ProjectItem {
  name: string;
  tagline: string;
  description: string;
  technologies: string[];
  features: string[];
  workflowSteps: {
    title: string;
    description: string;
    icon: string;
  }[];
}

export interface EducationItem {
  school: string;
  degree: string;
  duration: string;
  location: string;
  details: string;
  highlight: string;
}

export interface CertificationItem {
  name: string;
  score: string;
  issuer: string;
}
