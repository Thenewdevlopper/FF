export interface ComparisonCriteria {
  label: string;
  scoreA: number; // 1-10
  scoreB: number; // 1-10
  comment: string;
}

export interface CaseStudyDetail {
  prompt: string;
  responseA: string;
  responseB: string;
  speedA: string;
  speedB: string;
}

export interface Comparison {
  id: string;
  title: string;
  category: string;
  toolA: {
    name: string;
    logo: string;
    description: string;
  };
  toolB: {
    name: string;
    logo: string;
    description: string;
  };
  criteria: ComparisonCriteria[];
  caseStudy: CaseStudyDetail;
  verdict: string;
  winnerId: string; // id of toolA or toolB
  date: string;
}

export const comparisonsData: Comparison[] = [
  {
    id: "claude-vs-chatgpt",
    title: "Claude 3.5 Sonnet vs GPT-4o: The Ultimate AI Showdown",
    category: "AI Tools",
    date: "2024-03-20",
    toolA: {
      name: "Claude 3.5 Sonnet",
      logo: "/images/tools/claude-color.png",
      description: "Anthropic's latest model designed for more natural, nuanced conversation and coding."
    },
    toolB: {
      name: "ChatGPT (GPT-4o)",
      logo: "/images/tools/openai-ai.png",
      description: "OpenAI's flagship multimodal model with incredible speed and versatile capabilities."
    },
    criteria: [
      { label: "Coding Ability", scoreA: 10, scoreB: 9, comment: "Claude 3.5 Sonnet shows superior understanding of complex code structures." },
      { label: "Creative Writing", scoreA: 9, scoreB: 8, comment: "Claude feels more 'human' and less robotic in its prose." },
      { label: "Speed", scoreA: 8, scoreB: 10, comment: "GPT-4o is significantly faster in generating responses." },
      { label: "Multimodality", scoreA: 7, scoreB: 10, comment: "OpenAI leads with voice and real-time vision capabilities." }
    ],
    caseStudy: {
      prompt: "Write a React component for a complex dashboard with a sidebar, header, and a responsive grid of cards. Use Tailwind CSS and ensure the code is modular and clean.",
      responseA: "Certainly! Here is a modular React dashboard component using Tailwind. I've separated the Sidebar, Header, and MainGrid into their own functional components for better maintainability... (Full code provided with detailed component structure)",
      responseB: "Here is your React dashboard with Tailwind. I've included all requested sections in a single file for quick implementation... (Code provided, less modular but very fast to generate)",
      speedA: "12.4 seconds",
      speedB: "4.2 seconds"
    },
    verdict: "While GPT-4o wins on sheer speed and multimodal features, Claude 3.5 Sonnet is our top pick for professional coding and high-quality writing due to its superior reasoning and nuance.",
    winnerId: "claude-3-5-sonnet"
  },
];

export const BEST_TOOLS_CATEGORIES = [
  "All", 
  "AI Tools", 
  "Design", 
  "Security", 
  "Games", 
  "Streaming", 
  "Social Media", 
  "Productivity", 
  "Gift Cards", 
  "Software",
  "Education"
];
