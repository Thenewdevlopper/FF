export interface Review {
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Advantage {
  title: string;
  description: string;
}

export interface Deal {
  id: string;
  name: string;
  description: string;
  price: string;
  originalPrice?: string;
  image: string;
  category: string;
  features: string[];
  reviews: Review[];
  advantages: Advantage[];
  blogLink: string;
  whatsappNumber: string;
}

export const DEALS_CATEGORIES = [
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

export const dealsData: Deal[] = [
  {
    id: "chatgpt-plus-1-month",
    name: "ChatGPT Plus 1 Month",
    description: "Experience OpenAI's most capable model, GPT-4, with priority access and faster response times.",
    price: "$16",
    originalPrice: "$24",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg",
    category: "AI Tools",
    features: [
      "GPT-4 Access",
      "DALL·E 3 Image Generation",
      "Advanced Data Analysis",
      "Priority Access"
    ],
    reviews: [
      { user: "Verified Buyer", rating: 5, comment: "Fast and reliable global service! Perfect for my needs.", date: "2024-03-24" }
    ],
    advantages: [
      { title: "Global Access", description: "Works perfectly in any region or country." },
      { title: "Instant Delivery", description: "Get your product within minutes after purchase." }
    ],
    blogLink: "/blog/premium-deals",
    whatsappNumber: "1234567890"
  },
  {
    id: "chatgpt-plus-3-months",
    name: "ChatGPT Plus 3 Months",
    description: "3-month subscription for ChatGPT Plus. Unlock the full potential of GPT-4 at a lower per-month cost.",
    price: "$34",
    originalPrice: "$51",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg",
    category: "AI Tools",
    features: [
      "GPT-4 Access",
      "DALL·E 3 Image Generation",
      "Advanced Data Analysis",
      "Extended Access"
    ],
    reviews: [
      { user: "Verified Buyer", rating: 5, comment: "Fast and reliable global service! Perfect for my needs.", date: "2024-03-24" }
    ],
    advantages: [
      { title: "Global Access", description: "Works perfectly in any region or country." },
      { title: "Instant Delivery", description: "Get your product within minutes after purchase." }
    ],
    blogLink: "/blog/premium-deals",
    whatsappNumber: "1234567890"
  },
  {
    id: "chatgpt-plus-6-months",
    name: "ChatGPT Plus 6 Months",
    description: "Half-year premium access to ChatGPT Plus. The ultimate AI companion for coding, writing, and research.",
    price: "$61",
    originalPrice: "$92",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg",
    category: "AI Tools",
    features: [
      "GPT-4 Access",
      "DALL·E 3 Image Generation",
      "Advanced Data Analysis",
      "Best Value"
    ],
    reviews: [
      { user: "Verified Buyer", rating: 5, comment: "Fast and reliable global service! Perfect for my needs.", date: "2024-03-24" }
    ],
    advantages: [
      { title: "Global Access", description: "Works perfectly in any region or country." },
      { title: "Instant Delivery", description: "Get your product within minutes after purchase." }
    ],
    blogLink: "/blog/premium-deals",
    whatsappNumber: "1234567890"
  },
  {
    id: "claude-team-1-month",
    name: "Claude AI Team Standard 1 Month",
    description: "Team access to Anthropic's Claude. Perfect for collaborative coding, research, and nuanced writing.",
    price: "$21",
    originalPrice: "$32",
    image: "https://upload.wikimedia.org/wikipedia/commons/4/4b/Anthropic_logo.svg",
    category: "AI Tools",
    features: [
      "Claude 3 Opus & Sonnet Access",
      "Expanded Context Window",
      "Team Collaboration",
      "Priority Processing"
    ],
    reviews: [
      { user: "Verified Buyer", rating: 5, comment: "Fast and reliable global service! Perfect for my needs.", date: "2024-03-24" }
    ],
    advantages: [
      { title: "Global Access", description: "Works perfectly in any region or country." },
      { title: "Instant Delivery", description: "Get your product within minutes after purchase." }
    ],
    blogLink: "/blog/premium-deals",
    whatsappNumber: "1234567890"
  },
  {
    id: "netflix-premium-180-days",
    name: "Netflix 180 Days 4K UHD Premium",
    description: "6 Months of Netflix Premium. Stream your favorite movies and shows in Ultra HD 4K without VPN.",
    price: "$21",
    originalPrice: "$32",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
    category: "Streaming",
    features: [
      "Ultra HD (4K) + HDR",
      "No VPN Required",
      "Watch Offline",
      "Unlimited Movies & TV"
    ],
    reviews: [
      { user: "Verified Buyer", rating: 5, comment: "Fast and reliable global service! Perfect for my needs.", date: "2024-03-24" }
    ],
    advantages: [
      { title: "Global Access", description: "Works perfectly in any region or country." },
      { title: "Instant Delivery", description: "Get your product within minutes after purchase." }
    ],
    blogLink: "/blog/premium-deals",
    whatsappNumber: "1234567890"
  },
  {
    id: "adobe-acrobat-pro-1-year",
    name: "Adobe Acrobat Pro 1 Year",
    description: "Official Adobe Acrobat Pro 1-year subscription for Mac & Windows. Edit, convert, and sign PDFs securely.",
    price: "$50",
    originalPrice: "$75",
    image: "https://upload.wikimedia.org/wikipedia/commons/5/5a/Adobe_Acrobat_Icon_2020.svg",
    category: "Software",
    features: [
      "Edit Text & Images in PDF",
      "Convert PDFs to Office Formats",
      "E-Sign Documents",
      "Official Warranty"
    ],
    reviews: [
      { user: "Verified Buyer", rating: 5, comment: "Fast and reliable global service! Perfect for my needs.", date: "2024-03-24" }
    ],
    advantages: [
      { title: "Global Access", description: "Works perfectly in any region or country." },
      { title: "Instant Delivery", description: "Get your product within minutes after purchase." }
    ],
    blogLink: "/blog/premium-deals",
    whatsappNumber: "1234567890"
  },
  {
    id: "ai-voice-changer-europe",
    name: "AI Voice Changer Europe",
    description: "Premium AI voice changer key. Transform your voice in real-time for gaming, streaming, or content creation.",
    price: "$11",
    originalPrice: "$16",
    image: "https://cdn-icons-png.flaticon.com/512/3592/3592882.png",
    category: "AI Tools",
    features: [
      "Real-time Voice Morphing",
      "High-Quality AI Models",
      "European Server Key",
      "Stream Integration"
    ],
    reviews: [
      { user: "Verified Buyer", rating: 5, comment: "Fast and reliable global service! Perfect for my needs.", date: "2024-03-24" }
    ],
    advantages: [
      { title: "Global Access", description: "Works perfectly in any region or country." },
      { title: "Instant Delivery", description: "Get your product within minutes after purchase." }
    ],
    blogLink: "/blog/premium-deals",
    whatsappNumber: "1234567890"
  },
  {
    id: "davinci-ai-image-generator-us",
    name: "DaVinci AI Image Generator US",
    description: "US Key for DaVinci AI. Generate stunning, high-resolution AI art and images effortlessly.",
    price: "$11",
    originalPrice: "$16",
    image: "https://cdn.worldvectorlogo.com/logos/davinci-resolve-1.svg",
    category: "AI Tools",
    features: [
      "High-res Image Generation",
      "Multiple AI Models",
      "US Server Key",
      "Commercial Use Rights"
    ],
    reviews: [
      { user: "Verified Buyer", rating: 5, comment: "Fast and reliable global service! Perfect for my needs.", date: "2024-03-24" }
    ],
    advantages: [
      { title: "Global Access", description: "Works perfectly in any region or country." },
      { title: "Instant Delivery", description: "Get your product within minutes after purchase." }
    ],
    blogLink: "/blog/premium-deals",
    whatsappNumber: "1234567890"
  },
  {
    id: "youtube-premium-family-5-months",
    name: "YouTube Premium Family Plan 5 Months",
    description: "5-month membership to YouTube Premium Family Plan. Ad-free videos, background play, and YouTube Music.",
    price: "$16",
    originalPrice: "$24",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/09/YouTube_full-color_icon_%282017%29.svg",
    category: "Streaming",
    features: [
      "Ad-Free Videos",
      "Background Play",
      "YouTube Music Premium",
      "Family Access"
    ],
    reviews: [
      { user: "Verified Buyer", rating: 5, comment: "Fast and reliable global service! Perfect for my needs.", date: "2024-03-24" }
    ],
    advantages: [
      { title: "Global Access", description: "Works perfectly in any region or country." },
      { title: "Instant Delivery", description: "Get your product within minutes after purchase." }
    ],
    blogLink: "/blog/premium-deals",
    whatsappNumber: "1234567890"
  },
  {
    id: "spotify-individual-premium-6-months",
    name: "Spotify Individual Premium 6 Months",
    description: "Ad-free music listening with offline downloads. 6 months of uninterrupted high-quality audio.",
    price: "$14",
    originalPrice: "$21",
    image: "https://upload.wikimedia.org/wikipedia/commons/2/26/Spotify_logo_with_text.svg",
    category: "Streaming",
    features: [
      "Ad-free Music",
      "Download to Listen Offline",
      "Unlimited Skips",
      "High Audio Quality"
    ],
    reviews: [
      { user: "Verified Buyer", rating: 5, comment: "Fast and reliable global service! Perfect for my needs.", date: "2024-03-24" }
    ],
    advantages: [
      { title: "Global Access", description: "Works perfectly in any region or country." },
      { title: "Instant Delivery", description: "Get your product within minutes after purchase." }
    ],
    blogLink: "/blog/premium-deals",
    whatsappNumber: "1234567890"
  },
  {
    id: "deepl-advanced-1-month",
    name: "DeepL Advanced 1 Month",
    description: "DeepL Advanced subscription. Translate up to 20 files (20MB each) with the world's most accurate AI translator.",
    price: "$11",
    originalPrice: "$16",
    image: "https://upload.wikimedia.org/wikipedia/commons/4/4c/DeepL_logo.svg",
    category: "Education",
    features: [
      "Advanced AI Translation",
      "Up to 20 Files (20MB limit)",
      "Data Security",
      "API Access (Optional)"
    ],
    reviews: [
      { user: "Verified Buyer", rating: 5, comment: "Fast and reliable global service! Perfect for my needs.", date: "2024-03-24" }
    ],
    advantages: [
      { title: "Global Access", description: "Works perfectly in any region or country." },
      { title: "Instant Delivery", description: "Get your product within minutes after purchase." }
    ],
    blogLink: "/blog/premium-deals",
    whatsappNumber: "1234567890"
  },
  {
    id: "sora-2-invitation-code",
    name: "New AI Sora 2 Invitation Code",
    description: "Exclusive invitation code for the breakthrough Sora 2 AI video generation platform.",
    price: "$16",
    originalPrice: "$24",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/04/OpenAI_Logo.svg",
    category: "AI Tools",
    features: [
      "AI Video Generation",
      "Next-Gen Models",
      "Priority Queue",
      "Exclusive Access"
    ],
    reviews: [
      { user: "Verified Buyer", rating: 5, comment: "Fast and reliable global service! Perfect for my needs.", date: "2024-03-24" }
    ],
    advantages: [
      { title: "Global Access", description: "Works perfectly in any region or country." },
      { title: "Instant Delivery", description: "Get your product within minutes after purchase." }
    ],
    blogLink: "/blog/premium-deals",
    whatsappNumber: "1234567890"
  },
  {
    id: "discord-nitro-1-year-boosts",
    name: "Discord Nitro Premium 1 Year + 2 Boosts",
    description: "1-year Discord Nitro with 2 Server Boosts. Custom emojis, larger uploads, and HD streaming.",
    price: "$31",
    originalPrice: "$46",
    image: "https://upload.wikimedia.org/wikipedia/commons/c/c5/Discord_full_logo.svg",
    category: "Social Media",
    features: [
      "2 Server Boosts included",
      "Custom Emojis & Profiles",
      "500MB Uploads",
      "HD Video Streaming"
    ],
    reviews: [
      { user: "Verified Buyer", rating: 5, comment: "Fast and reliable global service! Perfect for my needs.", date: "2024-03-24" }
    ],
    advantages: [
      { title: "Global Access", description: "Works perfectly in any region or country." },
      { title: "Instant Delivery", description: "Get your product within minutes after purchase." }
    ],
    blogLink: "/blog/premium-deals",
    whatsappNumber: "1234567890"
  },
  {
    id: "discord-nitro-1-month-boosts",
    name: "Discord Nitro Premium 1 Month + 2 Boosts",
    description: "1-month Discord Nitro with 2 Server Boosts. Enhance your Discord experience for a month.",
    price: "$9",
    originalPrice: "$14",
    image: "https://upload.wikimedia.org/wikipedia/commons/c/c5/Discord_full_logo.svg",
    category: "Social Media",
    features: [
      "2 Server Boosts included",
      "Custom Emojis",
      "50MB Uploads",
      "HD Video Streaming"
    ],
    reviews: [
      { user: "Verified Buyer", rating: 5, comment: "Fast and reliable global service! Perfect for my needs.", date: "2024-03-24" }
    ],
    advantages: [
      { title: "Global Access", description: "Works perfectly in any region or country." },
      { title: "Instant Delivery", description: "Get your product within minutes after purchase." }
    ],
    blogLink: "/blog/premium-deals",
    whatsappNumber: "1234567890"
  },
  {
    id: "apple-tv-12-months",
    name: "Apple TV+ 12 Months",
    description: "A full year of Apple TV+. Watch award-winning original series and films in 4K HDR.",
    price: "$21",
    originalPrice: "$32",
    image: "https://upload.wikimedia.org/wikipedia/commons/e/ea/Apple_TV_Plus_Logo.svg",
    category: "Streaming",
    features: [
      "Apple Originals",
      "4K HDR Video",
      "Ad-Free Streaming",
      "Family Sharing"
    ],
    reviews: [
      { user: "Verified Buyer", rating: 5, comment: "Fast and reliable global service! Perfect for my needs.", date: "2024-03-24" }
    ],
    advantages: [
      { title: "Global Access", description: "Works perfectly in any region or country." },
      { title: "Instant Delivery", description: "Get your product within minutes after purchase." }
    ],
    blogLink: "/blog/premium-deals",
    whatsappNumber: "1234567890"
  },
  {
    id: "envato-elements-1-month",
    name: "Envato Elements 1 Month",
    description: "Unlimited downloads of stock videos, music, photos, templates, and more on your private account.",
    price: "$11",
    originalPrice: "$16",
    image: "https://upload.wikimedia.org/wikipedia/commons/3/36/Envato_logo.svg",
    category: "Design",
    features: [
      "Unlimited Downloads",
      "Stock Videos & Music",
      "Graphic Templates",
      "Private Account"
    ],
    reviews: [
      { user: "Verified Buyer", rating: 5, comment: "Fast and reliable global service! Perfect for my needs.", date: "2024-03-24" }
    ],
    advantages: [
      { title: "Global Access", description: "Works perfectly in any region or country." },
      { title: "Instant Delivery", description: "Get your product within minutes after purchase." }
    ],
    blogLink: "/blog/premium-deals",
    whatsappNumber: "1234567890"
  },
  {
    id: "canva-teams-12-months",
    name: "Canva Teams 12 Months",
    description: "Join a Canva Teams plan for 12 months. All Pro features plus collaborative team workspaces.",
    price: "$21",
    originalPrice: "$32",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/08/Canva_icon_2021.svg",
    category: "Design",
    features: [
      "All Canva Pro Features",
      "Team Collaboration",
      "Brand Kit Management",
      "Millions of Templates"
    ],
    reviews: [
      { user: "Verified Buyer", rating: 5, comment: "Fast and reliable global service! Perfect for my needs.", date: "2024-03-24" }
    ],
    advantages: [
      { title: "Global Access", description: "Works perfectly in any region or country." },
      { title: "Instant Delivery", description: "Get your product within minutes after purchase." }
    ],
    blogLink: "/blog/premium-deals",
    whatsappNumber: "1234567890"
  },
  {
    id: "midjourney-monthly-pro-plan",
    name: "Midjourney Monthly Pro Plan",
    description: "Create breathtaking AI art with the Midjourney Pro Plan. Fast GPU time and stealth mode.",
    price: "$16",
    originalPrice: "$24",
    image: "https://cdn.worldvectorlogo.com/logos/midjourney.svg",
    category: "Design",
    features: [
      "Fast GPU Processing",
      "Unlimited Relaxed GPU",
      "Stealth Image Generation",
      "Commercial Usage"
    ],
    reviews: [
      { user: "Verified Buyer", rating: 5, comment: "Fast and reliable global service! Perfect for my needs.", date: "2024-03-24" }
    ],
    advantages: [
      { title: "Global Access", description: "Works perfectly in any region or country." },
      { title: "Instant Delivery", description: "Get your product within minutes after purchase." }
    ],
    blogLink: "/blog/premium-deals",
    whatsappNumber: "1234567890"
  },
  {
    id: "linkedin-business-premium-12-months",
    name: "LinkedIn Business Premium 12 Months",
    description: "1-year LinkedIn Business Premium on your personal account. Accelerate your career and networking.",
    price: "$60",
    originalPrice: "$90",
    image: "https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png",
    category: "Productivity",
    features: [
      "InMail Messages",
      "See Who Viewed Your Profile",
      "Unlimited Browse",
      "LinkedIn Learning Access"
    ],
    reviews: [
      { user: "Verified Buyer", rating: 5, comment: "Fast and reliable global service! Perfect for my needs.", date: "2024-03-24" }
    ],
    advantages: [
      { title: "Global Access", description: "Works perfectly in any region or country." },
      { title: "Instant Delivery", description: "Get your product within minutes after purchase." }
    ],
    blogLink: "/blog/premium-deals",
    whatsappNumber: "1234567890"
  },
  {
    id: "duolingo-max-family-12-months",
    name: "Duolingo MAX 12 Month Family Plan",
    description: "Learn languages faster with Duolingo MAX Family Plan. Group invite for 12 months.",
    price: "$21",
    originalPrice: "$32",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/15/Duolingo_logo.svg",
    category: "Education",
    features: [
      "AI-powered Roleplay",
      "Explain My Answer",
      "Ad-Free Learning",
      "Unlimited Hearts"
    ],
    reviews: [
      { user: "Verified Buyer", rating: 5, comment: "Fast and reliable global service! Perfect for my needs.", date: "2024-03-24" }
    ],
    advantages: [
      { title: "Global Access", description: "Works perfectly in any region or country." },
      { title: "Instant Delivery", description: "Get your product within minutes after purchase." }
    ],
    blogLink: "/blog/premium-deals",
    whatsappNumber: "1234567890"
  },
  {
    id: "duolingo-max-individual-12-months",
    name: "Duolingo MAX Individual 12 Months",
    description: "Individual Duolingo MAX subscription. The ultimate AI-powered language learning experience.",
    price: "$16",
    originalPrice: "$24",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/15/Duolingo_logo.svg",
    category: "Education",
    features: [
      "AI-powered Roleplay",
      "Explain My Answer",
      "Ad-Free Learning",
      "Unlimited Hearts"
    ],
    reviews: [
      { user: "Verified Buyer", rating: 5, comment: "Fast and reliable global service! Perfect for my needs.", date: "2024-03-24" }
    ],
    advantages: [
      { title: "Global Access", description: "Works perfectly in any region or country." },
      { title: "Instant Delivery", description: "Get your product within minutes after purchase." }
    ],
    blogLink: "/blog/premium-deals",
    whatsappNumber: "1234567890"
  },
  {
    id: "super-duolingo-individual-12-months",
    name: "Super Duolingo Individual 12 Months",
    description: "Super Duolingo for 1 year. Learn quickly with no ads and unlimited hearts.",
    price: "$14",
    originalPrice: "$21",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/15/Duolingo_logo.svg",
    category: "Education",
    features: [
      "Ad-Free Learning",
      "Unlimited Hearts",
      "Personalized Practice",
      "Monthly Streak Repair"
    ],
    reviews: [
      { user: "Verified Buyer", rating: 5, comment: "Fast and reliable global service! Perfect for my needs.", date: "2024-03-24" }
    ],
    advantages: [
      { title: "Global Access", description: "Works perfectly in any region or country." },
      { title: "Instant Delivery", description: "Get your product within minutes after purchase." }
    ],
    blogLink: "/blog/premium-deals",
    whatsappNumber: "1234567890"
  },
  {
    id: "gemini-advanced-subscriptions",
    name: "Gemini Advanced Subscriptions",
    description: "Access Google's most capable AI model, Gemini Advanced. Tackle highly complex tasks.",
    price: "$16",
    originalPrice: "$24",
    image: "https://upload.wikimedia.org/wikipedia/commons/8/8a/Google_Gemini_logo.svg",
    category: "AI Tools",
    features: [
      "Gemini Advanced Access",
      "State-of-the-art Reasoning",
      "Google Ecosystem Integration",
      "Priority Processing"
    ],
    reviews: [
      { user: "Verified Buyer", rating: 5, comment: "Fast and reliable global service! Perfect for my needs.", date: "2024-03-24" }
    ],
    advantages: [
      { title: "Global Access", description: "Works perfectly in any region or country." },
      { title: "Instant Delivery", description: "Get your product within minutes after purchase." }
    ],
    blogLink: "/blog/premium-deals",
    whatsappNumber: "1234567890"
  }
];
