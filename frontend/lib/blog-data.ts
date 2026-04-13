export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  tags: string[];
}

export const BLOG_CATEGORIES = [
  "All",
  "AI Tools",
  "Productivity",
  "Design",
  "Development",
  "Marketing",
  "Guides"
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "10-real-ways-to-make-money-with-ai-tools-in-2026",
    title: "10 Real Ways to Make Money With AI Tools in 2026 (Tested & Ranked)",
    excerpt: "These are 10 real, working methods people are using right now in 2026 to make money with AI tools — ranked from easiest to most advanced, with honest income estimates and zero fluff.",
    content: "See markdown file for content...",
    category: "AI Tools",
    author: "FindFaster Team",
    date: "March 2026",
    readTime: "14 min read",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1000",
    tags: ["Make Money", "AI Tools", "Side Hustle"]
  },
  {
    id: "best-ai-coding-assistants-2024",
    title: "Best AI Coding Assistants 2024: Beyond GitHub Copilot",
    excerpt: "Explore the new wave of AI coding tools that are redefining developer productivity this year.",
    content: "Full content about Cursor, Claude Engineer, and more...",
    category: "Development",
    author: "Alex Rivera",
    date: "March 15, 2024",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1000",
    tags: ["AI", "Coding", "Review"]
  },
  {
    id: "mastering-claude-3-5-sonnet",
    title: "Mastering Claude 3.5 Sonnet: Advanced Prompting Techniques",
    excerpt: "Learn how to unlock the full potential of Anthropic's latest model with precise prompts.",
    content: "Detailed guide on XML tags, chain of thought, and artifacts...",
    category: "AI Tools",
    author: "Sarah Chen",
    date: "March 12, 2024",
    readTime: "12 min read",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1000",
    tags: ["Claude", "Prompt Engineering", "Tutorial"]
  },
  {
    id: "graphic-design-trends-ai-era",
    title: "Graphic Design Trends in the AI Era: What's Next?",
    excerpt: "How generative AI is changing the landscape of professional graphic design.",
    content: "Analysis of Canva, Adobe Firefly, and Midjourney impact...",
    category: "Design",
    author: "Marcus Thorne",
    date: "March 10, 2024",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=1000",
    tags: ["Design", "AI", "Trends"]
  },
  {
    id: "boost-marketing-with-ai-automation",
    title: "Boost Your Marketing ROI with AI Automation",
    excerpt: "A practical guide to automating your social media and email marketing with AI.",
    content: "Step-by-step workflow for modern marketers...",
    category: "Marketing",
    author: "Elena Rodriguez",
    date: "March 08, 2024",
    readTime: "15 min read",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000",
    tags: ["Marketing", "Automation"]
  }
];
