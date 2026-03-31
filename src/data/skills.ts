export interface SkillCategory {
  title: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Artificial Intelligence",
    skills: ["LLM Integration (RAG)", "Prompt Engineering", "Autonomous Agents", "Data Scraping & Mining"]
  },
  {
    title: "Software Engineering",
    skills: ["Full Stack Development", "Next.js / React", "TypeScript", "Database Architecture"]
  },
  {
    title: "Game Engineering",
    skills: ["Unity Engine", "Real-time Multiplayer", "Game Mechanics", "Monetization & Ad Optimization"]
  },
  {
    title: "Leadership & Strategy",
    skills: ["Team Leadership", "Creative Problem Solving", "Project Architecture", "Client Delivery"]
  }
];
