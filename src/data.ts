import { SkillItem, ProjectItem, EducationItem, CertificationItem } from "./types";

export const PERSONAL_INFO = {
  name: "Sugumaran T",
  title: "AI Engineer",
  specialties: ["Agentic AI", "Full Stack Developer", "Machine Learning", "Python Developer"],
  phone: "(+91) 6381549409",
  email: "vmaran070@gmail.com",
  address: "Morrais nagar, Oolaiyur main road, Tiruchirapalli, Trichy-620021",
  linkedin: "https://www.linkedin.com/in/vmaran-maran-30a581285?trk=contact-info",
  github: "https://github.com/vmaran070-afk",
  summary: "AI & Data Science Engineer specializing in Agentic AI and LARGE LANGUAGE MODELS (LLMs) orchestration. Expert in Python, n8n, and RAG, delivering real-world solutions like WhatsApp health bots and automated ML classifiers. SIH Grand Finalist with a focus on high-impact healthcare automation and industrial-grade Gen AI implementation.",
  aboutMe: "Passionate about building AI-driven solutions that solve real-world problems. Continuously learning and exploring the potential of Agentic AI and LARGE LANGUAGE MODELS (LLMs) to create impactful applications."
};

export const SKILLS: SkillItem[] = [
  { name: "Agentic AI", level: "Expert", category: "AI & LLM" },
  { name: "LLM Orchestration", level: "Expert", category: "AI & LLM" },
  { name: "Retrieval-Augmented Gen (RAG)", level: "Expert", category: "AI & LLM" },
  { name: "Full Stack Development", level: "Advanced", category: "Development" },
  { name: "Machine Learning", level: "Advanced", category: "AI & LLM" },
  { name: "Python Programming", level: "Expert", category: "Development" },
  { name: "Java Programming", level: "Advanced", category: "Development" },
  { name: "n8n (Workflows)", level: "Expert", category: "Tools & Platforms" },
  { name: "AI Studio", level: "Expert", category: "Tools & Platforms" },
  { name: "VS Code & Git", level: "Advanced", category: "Tools & Platforms" },
  { name: "Microsoft Azure", level: "Intermediate", category: "Tools & Platforms" },
  { name: "IBM Cloud", level: "Intermediate", category: "Tools & Platforms" }
];

export const PROJECTS: ProjectItem[] = [
  {
    name: "HEALTHMATE",
    tagline: "AI-Powered WhatsApp Healthcare Assistant",
    description: "Built an intelligent healthcare chatbot serving as a virtual medical assistant, orchestrating symptom collection, context checking, caregiver notification, and real-time medical recommendation workflows.",
    technologies: ["n8n", "Gemini API", "Python", "WhatsApp API", "RAG Pipeline"],
    features: [
      "Dynamic medical symptoms triage & guidance using active context.",
      "Automated critical severity level evaluation.",
      "Caregiver alerts & automatic SMS/WhatsApp notification triggers.",
      "RAG integration for reliable, evidence-grounded responses.",
      "Multi-agent orchestration mapping complex decision trees."
    ],
    workflowSteps: [
      {
        title: "User Symptom Input",
        description: "Patient describes symptoms naturally via text on WhatsApp.",
        icon: "MessageSquareText"
      },
      {
        title: "n8n Workflow Hub",
        description: "Orchestration layer parses the message and triggers active logic path.",
        icon: "Workflow"
      },
      {
        title: "LLM Clinical Analysis",
        description: "AI evaluates severity using Medical RAG context databases.",
        icon: "Brain"
      },
      {
        title: "Alert & Response Trigger",
        description: "Delivers guidance to patient; instantly notifies caregivers if flag is critical.",
        icon: "BellRing"
      }
    ]
  }
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    school: "Dhanalakshmi Srinivasan Engineering College (Autonomous)",
    degree: "B.Tech in Artificial Intelligence and Data Science Engineering",
    duration: "2023 - 2027",
    location: "Perambalur, India",
    details: "Currently pursuing 3rd year with deep exploration in multi-agent environments, model fine-tuning, neural networks, and prompt engineering paradigms.",
    highlight: "CGPA: 8.4 / 10"
  },
  {
    school: "Jagan Matha Matric Hr Sec School",
    degree: "12th Grade (HSC Board)",
    duration: "2022 - 2023",
    location: "Tiruchirapalli, KK Nagar",
    details: "Completed higher secondary curriculum with rigorous focus on Computer Science, Mathematics, and Physics.",
    highlight: "Completed with 84.83%"
  }
];

export const CERTIFICATIONS: CertificationItem[] = [
  { name: "NPTEL National Certification in Java Programming", score: "75% (Elite Badge)", issuer: "NPTEL / IIT" },
  { name: "Introduction to Large Language Models (LLM)", score: "60%", issuer: "AI Academy" }
];

export const SUGGESTED_QUESTIONS = [
  "Tell me about HealthMate & how it works.",
  "What is Sugumaran's experience with Agentic AI?",
  "How can I contact or hire him?",
  "What did he achieve in Smart India Hackathon?"
];
