import {
  Code2,
  Database,
  Zap,
  Settings,
  Brain,
  LayoutTemplate,
  Server,
  LucideIcon,
} from "lucide-react";

export interface Skill {
  name: string;
  proficiency: "Expert" | "Intermediate" | "Beginner";
  icon?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  color: {
    bg: string;
    border: string;
    text: string;
    glow: string;
    hover: string;
  };
  skills: Skill[];
  highlights?: string[];
}

export const skillsData: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    description:
      "Modern web interfaces with responsive design and interactive user experiences",
    icon: Code2,
    color: {
      bg: "bg-sky-950/40",
      border: "border-sky-500/30",
      text: "text-sky-300",
      glow: "shadow-[0_0_30px_rgba(14,165,233,0.2)]",
      hover:
        "hover:shadow-[0_0_50px_rgba(56,189,248,0.4)] hover:border-sky-400/60",
    },
    skills: [
      { name: "HTML5", proficiency: "Expert" },
      { name: "CSS3", proficiency: "Expert" },
      { name: "Tailwind CSS", proficiency: "Expert" },
      { name: "JavaScript (ES6+)", proficiency: "Expert" },
      { name: "TypeScript", proficiency: "Expert" },
      { name: "React.js", proficiency: "Expert" },
      { name: "Next.js", proficiency: "Expert" },
      { name: "Framer Motion", proficiency: "Intermediate" },
      { name: "Responsive Design", proficiency: "Expert" },
      { name: "Web Accessibility", proficiency: "Intermediate" },
    ],
    highlights: [
      "Built 10+ production web applications",
      "Expert in modern CSS techniques",
      "Strong focus on UX/UI best practices",
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    description:
      "Scalable APIs and server-side logic with robust architecture",
    icon: Server,
    color: {
      bg: "bg-emerald-950/40",
      border: "border-emerald-500/30",
      text: "text-emerald-300",
      glow: "shadow-[0_0_30px_rgba(16,185,129,0.2)]",
      hover:
        "hover:shadow-[0_0_50px_rgba(52,211,153,0.4)] hover:border-emerald-400/60",
    },
    skills: [
      { name: "Node.js", proficiency: "Expert" },
      { name: "Express.js", proficiency: "Expert" },
      { name: "REST APIs", proficiency: "Expert" },
      { name: "Authentication & JWT", proficiency: "Expert" },
      { name: "Python", proficiency: "Intermediate" },
      { name: "Flask", proficiency: "Intermediate" },
      { name: "FastAPI", proficiency: "Intermediate" },
      { name: "Java", proficiency: "Intermediate" },
      { name: "PHP", proficiency: "Beginner" },
      { name: "GraphQL", proficiency: "Intermediate" },
    ],
    highlights: [
      "Designed RESTful APIs serving 10k+ requests",
      "Expertise in microservices architecture",
      "Real-time system implementation",
    ],
  },
  {
    id: "database",
    title: "Databases & Storage",
    description: "Data modeling, querying, and optimized database management",
    icon: Database,
    color: {
      bg: "bg-violet-950/40",
      border: "border-violet-500/30",
      text: "text-violet-300",
      glow: "shadow-[0_0_30px_rgba(139,92,246,0.2)]",
      hover:
        "hover:shadow-[0_0_50px_rgba(196,181,253,0.4)] hover:border-violet-400/60",
    },
    skills: [
      { name: "MongoDB", proficiency: "Expert" },
      { name: "MySQL", proficiency: "Expert" },
      { name: "PostgreSQL", proficiency: "Expert" },
      { name: "Firebase", proficiency: "Intermediate" },
      { name: "Redis", proficiency: "Intermediate" },
      { name: "Mongoose (ODM)", proficiency: "Expert" },
      { name: "Sequelize (ORM)", proficiency: "Intermediate" },
      { name: "Database Design", proficiency: "Expert" },
      { name: "Query Optimization", proficiency: "Intermediate" },
      { name: "Data Modeling", proficiency: "Expert" },
    ],
    highlights: [
      "Optimized queries reducing load by 40%",
      "Designed scalable database schemas",
      "Real-time data synchronization",
    ],
  },
  {
    id: "tools",
    title: "Tools & DevOps",
    description:
      "Development tools, CI/CD, containerization, and deployment",
    icon: Settings,
    color: {
      bg: "bg-orange-950/40",
      border: "border-orange-500/30",
      text: "text-orange-300",
      glow: "shadow-[0_0_30px_rgba(249,115,22,0.2)]",
      hover:
        "hover:shadow-[0_0_50px_rgba(253,186,116,0.4)] hover:border-orange-400/60",
    },
    skills: [
      { name: "Git & GitHub", proficiency: "Expert" },
      { name: "VS Code", proficiency: "Expert" },
      { name: "Postman", proficiency: "Expert" },
      { name: "Docker", proficiency: "Intermediate" },
      { name: "Docker Compose", proficiency: "Intermediate" },
      { name: "Linux & Bash", proficiency: "Intermediate" },
      { name: "Vercel", proficiency: "Expert" },
      { name: "AWS (S3, EC2)", proficiency: "Intermediate" },
      { name: "CI/CD Pipelines", proficiency: "Intermediate" },
      { name: "npm & Yarn", proficiency: "Expert" },
    ],
    highlights: [
      "Deployed 15+ projects to production",
      "Proficient in containerization",
      "Version control best practices",
    ],
  },
  {
    id: "concepts",
    title: "Core Concepts",
    description: "Fundamental CS knowledge and architectural patterns",
    icon: Brain,
    color: {
      bg: "bg-pink-950/40",
      border: "border-pink-500/30",
      text: "text-pink-300",
      glow: "shadow-[0_0_30px_rgba(236,72,153,0.2)]",
      hover:
        "hover:shadow-[0_0_50px_rgba(249,168,212,0.4)] hover:border-pink-400/60",
    },
    skills: [
      { name: "Data Structures", proficiency: "Expert" },
      { name: "Algorithms", proficiency: "Expert" },
      { name: "Time & Space Complexity", proficiency: "Expert" },
      { name: "OOP Principles", proficiency: "Expert" },
      { name: "SOLID Principles", proficiency: "Expert" },
      { name: "Design Patterns", proficiency: "Expert" },
      { name: "MVC Architecture", proficiency: "Expert" },
      { name: "RESTful Design", proficiency: "Expert" },
      { name: "Problem Solving", proficiency: "Expert" },
      { name: "Clean Code", proficiency: "Expert" },
    ],
    highlights: [
      "Solved 200+ algorithmic problems",
      "Strong DSA foundation",
      "Competitive programming experience",
    ],
  },
  {
    id: "specializations",
    title: "Specializations",
    description: "Advanced technologies and specialized domains",
    icon: Zap,
    color: {
      bg: "bg-cyan-950/40",
      border: "border-cyan-500/30",
      text: "text-cyan-300",
      glow: "shadow-[0_0_30px_rgba(34,211,238,0.2)]",
      hover:
        "hover:shadow-[0_0_50px_rgba(165,243,252,0.4)] hover:border-cyan-400/60",
    },
    skills: [
      { name: "AI/Machine Learning Basics", proficiency: "Intermediate" },
      { name: "Hugging Face Integration", proficiency: "Intermediate" },
      { name: "Real-time Systems", proficiency: "Intermediate" },
      { name: "WebSockets", proficiency: "Intermediate" },
      { name: "API Integration", proficiency: "Expert" },
      { name: "Third-party APIs", proficiency: "Expert" },
      { name: "Twilio Integration", proficiency: "Intermediate" },
      { name: "Security Best Practices", proficiency: "Expert" },
      { name: "Testing (Jest, Mocha)", proficiency: "Intermediate" },
      { name: "Team Collaboration", proficiency: "Expert" },
    ],
    highlights: [
      "Implemented AI-powered chatbots",
      "Real-time notification systems",
      "Advanced API integrations",
    ],
  },
];

export const getProficiencyColor = (
  proficiency: "Expert" | "Intermediate" | "Beginner"
) => {
  switch (proficiency) {
    case "Expert":
      return "bg-sky-500/80 text-sky-100";
    case "Intermediate":
      return "bg-emerald-500/60 text-emerald-100";
    case "Beginner":
      return "bg-slate-600/50 text-slate-200";
  }
};

export const getProficiencyIcon = (
  proficiency: "Expert" | "Intermediate" | "Beginner"
) => {
  switch (proficiency) {
    case "Expert":
      return "★★★";
    case "Intermediate":
      return "★★☆";
    case "Beginner":
      return "★☆☆";
  }
};
