export interface Package {
  name: string;
  price: string;
  features: string[];
}

export interface Tool {
  id: string;
  name: string;
  description: string;
  category: string;
  howToUse: string;
  bestWayToUse: string;
  image: string;
  packages: Package[];
  similarBlockTitle: string;
  similarBlockLink: string;
}

export const TOOLS_CATEGORIES = [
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

export const toolsData: Tool[] = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    description: "A powerful AI language model for conversation and content generation.",
    category: "AI Tools",
    howToUse: "Simply type your prompt in the message box and press enter. You can ask questions, generate text, or even write code.",
    bestWayToUse: "Use specific instructions and provide context for more accurate results. Iterative prompting helps refine the output.",
    image: "https://upload.wikimedia.org/wikipedia/commons/e/ef/ChatGPT-Logo.svg",
    packages: [
      { name: "Free", price: "$0/mo", features: ["Access to GPT-3.5", "Standard response speed"] },
      { name: "Plus", price: "$20/mo", features: ["Access to GPT-4", "Faster response speed", "Priority access to new features"] }
    ],
    similarBlockTitle: "How to use AI for better writing",
    similarBlockLink: "/blog/ai-writing-guide"
  },
  {
    id: "figma",
    name: "Figma",
    description: "The collaborative interface design tool for teams.",
    category: "Design",
    howToUse: "Create a new file, add frames, and use the vector tools to design your UI. Share the link with teammates for real-time collaboration.",
    bestWayToUse: "Utilize components and auto-layout to create maintainable and responsive designs.",
    image: "https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg",
    packages: [
      { name: "Starter", price: "$0", features: ["3 files", "Unlimited collaborators"] },
      { name: "Professional", price: "$12/ed/mo", features: ["Unlimited files", "Sharing permissions", "Private projects"] }
    ],
    similarBlockTitle: "Design systems implementation",
    similarBlockLink: "/blog/design-systems"
  },
  {
    id: "vscode",
    name: "VS Code",
    description: "Code editing. Redefined. High-performance code editor.",
    category: "Software",
    howToUse: "Install extensions for your language, open a folder, and start coding. Use the integrated terminal for running commands.",
    bestWayToUse: "Master keyboard shortcuts and use the command palette (Cmd/Ctrl + Shift + P) for quick access to any feature.",
    image: "https://upload.wikimedia.org/wikipedia/commons/9/9a/Visual_Studio_Code_1.35_icon.svg",
    packages: [
      { name: "Free", price: "$0", features: ["Open Source", "Extensions market", "Built-in Git"] }
    ],
    similarBlockTitle: "Optimizing your VS Code setup",
    similarBlockLink: "/blog/vscode-tips"
  },
  {
    id: "notion",
    name: "Notion",
    description: "The all-in-one workspace for your notes, tasks, and wikis.",
    category: "Productivity",
    howToUse: "Create pages, use / commands to add blocks like headings, lists, or tables. Organize pages into databases for better tracking.",
    bestWayToUse: "Use templates to jumpstart your workflow and connect databases to create a custom dashboard.",
    image: "https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png",
    packages: [
      { name: "Free", price: "$0", features: ["Unlimited blocks for individuals", "Collaborate with 5 guests"] },
      { name: "Plus", price: "$8/mo", features: ["Unlimited blocks for teams", "Unlimited file uploads", "30-day page history"] }
    ],
    similarBlockTitle: "Mastering Notion databases",
    similarBlockLink: "/blog/notion-data"
  },
  {
    id: "nordvpn-tool",
    name: "NordVPN",
    description: "Secure, private access to the internet with global server coverage.",
    category: "Security",
    howToUse: "Install the app, login, and click 'Quick Connect' to secure your connection.",
    bestWayToUse: "Use specialized servers like Onion Over VPN for maximum privacy.",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/1b/NordVPN_logo.svg",
    packages: [
      { name: "Standard", price: "$3.99/mo", features: ["Safe high-speed VPN", "Malware protection", "Tracker & ad blocker"] }
    ],
    similarBlockTitle: "Online privacy essentials",
    similarBlockLink: "/blog/privacy-guide"
  }
];
