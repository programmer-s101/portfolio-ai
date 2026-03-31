export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  link?: string;
}

export const projects: Project[] = [
  {
    id: "ai-scraper",
    title: "AI DMCA Scraper",
    description: "Crawls the internet autonomously to detect pirated content, collects evidence, and triggers DMCA takedown requests automatically based on confidence scores.",
    tags: ["Web Scraping", "AI Agents", "Automation", "DMCA"],
  },
  {
    id: "ai-exam",
    title: "AI Exam System",
    description: "A complete offline-to-online examination ecosystem. Includes a secure tablet kiosk app for students and an advanced administrative dashboard for managing exams.",
    tags: ["Kiosk App", "Dashboard", "Full Stack", "Education"],
  },
  {
    id: "rag-inquiry",
    title: "RAG Inquiry System",
    description: "An AI-powered customer inquiry chatbot utilizing Retrieval-Augmented Generation. Collects queries, summarizes conversations, and routes critical decisions to the owner.",
    tags: ["RAG", "LLM", "Chatbot", "Customer Service"],
  },
  {
    id: "telegram-bot",
    title: "Telegram Live Sync Bot",
    description: "A bot for a service company seamlessly connected to a live production database. Pushes real-time alerts and strategic updates directly to the owner via Telegram.",
    tags: ["Telegram API", "Database Sync", "Notifications"],
  },
  {
    id: "rag-chatbot",
    title: "Internal RAG Expert",
    description: "An AI chatbot trained strictly on an internal knowledge base. Resolves queries accurately by citing specific internal data sources without hallucinating.",
    tags: ["Knowledge Base", "RAG", "Prompt Engineering"],
  },
  {
    id: "fullstack-game",
    title: "Full Stack Game Dev",
    description: "Developed and shipped a full-stack gaming experience outlining rigorous mechanics, backend infrastructure, and engaging real-time gameplay loops.",
    tags: ["Game Dev", "Real-time", "Backend"],
  }
];
