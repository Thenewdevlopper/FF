import json
import re
import math

raw_items = [
    ("ChatGPT Plus 1 Month", 10, 6, "AI Tools", "Experience OpenAI's most capable model, GPT-4, with priority access and faster response times.", ["GPT-4 Access", "DALL·E 3 Image Generation", "Advanced Data Analysis", "Priority Access"], "https://cdn.simpleicons.org/openai/white", "1", "chatgpt-plus-1-month"),
    ("ChatGPT Plus 3 Months", 28, 6, "AI Tools", "3-month subscription for ChatGPT Plus. Unlock the full potential of GPT-4 at a lower per-month cost.", ["GPT-4 Access", "DALL·E 3 Image Generation", "Advanced Data Analysis", "Extended Access"], "https://cdn.simpleicons.org/openai/white", "3", "chatgpt-plus-3-months"),
    ("ChatGPT Plus 6 Months", 55, 6, "AI Tools", "Half-year premium access to ChatGPT Plus. The ultimate AI companion for coding, writing, and research.", ["GPT-4 Access", "DALL·E 3 Image Generation", "Advanced Data Analysis", "Best Value"], "https://cdn.simpleicons.org/openai/white", "6", "chatgpt-plus-6-months"),
    ("Claude AI Team Standard 1 Month", 15, 6, "AI Tools", "Team access to Anthropic's Claude. Perfect for collaborative coding, research, and nuanced writing.", ["Claude 3 Opus & Sonnet Access", "Expanded Context Window", "Team Collaboration", "Priority Processing"], "https://cdn.simpleicons.org/anthropic/white", "1", "claude-team-1-month"),
    ("Netflix 180 Days 4K UHD Premium", 15, 6, "Streaming", "6 Months of Netflix Premium. Stream your favorite movies and shows in Ultra HD 4K without VPN.", ["Ultra HD (4K) + HDR", "No VPN Required", "Watch Offline", "Unlimited Movies & TV"], "https://cdn.simpleicons.org/netflix/E50914", "6", "netflix-premium-180-days"),
    ("Adobe Acrobat Pro 1 Year", 20, 30, "Software", "Official Adobe Acrobat Pro 1-year subscription for Mac & Windows. Edit, convert, and sign PDFs securely.", ["Edit Text & Images in PDF", "Convert PDFs to Office Formats", "E-Sign Documents", "Official Warranty"], "https://cdn.simpleicons.org/adobeacrobatreader/FF0000", "12", "adobe-acrobat-pro-1-year"),
    ("AI Voice Changer Europe", 5, 6, "AI Tools", "Premium AI voice changer key. Transform your voice in real-time for gaming, streaming, or content creation.", ["Real-time Voice Morphing", "High-Quality AI Models", "European Server Key", "Stream Integration"], "https://cdn.simpleicons.org/audiomack/white", "12", "ai-voice-changer-europe"),
    ("DaVinci AI Image Generator US", 5, 6, "AI Tools", "US Key for DaVinci AI. Generate stunning, high-resolution AI art and images effortlessly.", ["High-res Image Generation", "Multiple AI Models", "US Server Key", "Commercial Use Rights"], "https://cdn.simpleicons.org/davinciresolve/white", "12", "davinci-ai-image-generator-us"),
    ("YouTube Premium Family Plan 5 Months", 10, 6, "Streaming", "5-month membership to YouTube Premium Family Plan. Ad-free videos, background play, and YouTube Music.", ["Ad-Free Videos", "Background Play", "YouTube Music Premium", "Family Access"], "https://cdn.simpleicons.org/youtube/FF0000", "5", "youtube-premium-family-5-months"),
    ("Spotify Individual Premium 6 Months", 8, 6, "Streaming", "Ad-free music listening with offline downloads. 6 months of uninterrupted high-quality audio.", ["Ad-free Music", "Download to Listen Offline", "Unlimited Skips", "High Audio Quality"], "https://cdn.simpleicons.org/spotify/1DB954", "6", "spotify-individual-premium-6-months"),
    ("DeepL Advanced 1 Month", 5, 6, "Education", "DeepL Advanced subscription. Translate up to 20 files (20MB each) with the world's most accurate AI translator.", ["Advanced AI Translation", "Up to 20 Files (20MB limit)", "Data Security", "API Access (Optional)"], "https://cdn.simpleicons.org/deepl/0F2B46", "1", "deepl-advanced-1-month"),
    ("New AI Sora 2 Invitation Code", 10, 6, "AI Tools", "Exclusive invitation code for the breakthrough Sora 2 AI video generation platform.", ["AI Video Generation", "Next-Gen Models", "Priority Queue", "Exclusive Access"], "https://cdn.simpleicons.org/openai/white", "12", "sora-2-invitation-code"),
    ("Discord Nitro Premium 1 Year + 2 Boosts", 25, 6, "Social Media", "1-year Discord Nitro with 2 Server Boosts. Custom emojis, larger uploads, and HD streaming.", ["2 Server Boosts included", "Custom Emojis & Profiles", "500MB Uploads", "HD Video Streaming"], "https://cdn.simpleicons.org/discord/5865F2", "12", "discord-nitro-1-year-boosts"),
    ("Discord Nitro Premium 1 Month + 2 Boosts", 3, 6, "Social Media", "1-month Discord Nitro with 2 Server Boosts. Enhance your Discord experience for a month.", ["2 Server Boosts included", "Custom Emojis", "50MB Uploads", "HD Video Streaming"], "https://cdn.simpleicons.org/discord/5865F2", "1", "discord-nitro-1-month-boosts"),
    ("Apple TV+ 12 Months", 15, 6, "Streaming", "A full year of Apple TV+. Watch award-winning original series and films in 4K HDR.", ["Apple Originals", "4K HDR Video", "Ad-Free Streaming", "Family Sharing"], "https://cdn.simpleicons.org/appletv/white", "12", "apple-tv-12-months"),
    ("Envato Elements 1 Month", 5, 6, "Design", "Unlimited downloads of stock videos, music, photos, templates, and more on your private account.", ["Unlimited Downloads", "Stock Videos & Music", "Graphic Templates", "Private Account"], "https://cdn.simpleicons.org/envato/81B541", "1", "envato-elements-1-month"),
    ("Canva Teams 12 Months", 15, 6, "Design", "Join a Canva Teams plan for 12 months. All Pro features plus collaborative team workspaces.", ["All Canva Pro Features", "Team Collaboration", "Brand Kit Management", "Millions of Templates"], "https://cdn.simpleicons.org/canva/00C4CC", "12", "canva-teams-12-months"),
    ("Midjourney Monthly Pro Plan", 10, 6, "Design", "Create breathtaking AI art with the Midjourney Pro Plan. Fast GPU time and stealth mode.", ["Fast GPU Processing", "Unlimited Relaxed GPU", "Stealth Image Generation", "Commercial Usage"], "https://cdn.simpleicons.org/midjourney/white", "1", "midjourney-monthly-pro-plan"),
    ("LinkedIn Business Premium 12 Months", 40, 20, "Productivity", "1-year LinkedIn Business Premium on your personal account. Accelerate your career and networking.", ["InMail Messages", "See Who Viewed Your Profile", "Unlimited Browse", "LinkedIn Learning Access"], "https://cdn.simpleicons.org/linkedin/0A66C2", "12", "linkedin-business-premium-12-months"),
    ("Duolingo MAX 12 Month Family Plan", 15, 6, "Education", "Learn languages faster with Duolingo MAX Family Plan. Group invite for 12 months.", ["AI-powered Roleplay", "Explain My Answer", "Ad-Free Learning", "Unlimited Hearts"], "https://cdn.simpleicons.org/duolingo/58CC02", "12", "duolingo-max-family-12-months"),
    ("Duolingo MAX Individual 12 Months", 10, 6, "Education", "Individual Duolingo MAX subscription. The ultimate AI-powered language learning experience.", ["AI-powered Roleplay", "Explain My Answer", "Ad-Free Learning", "Unlimited Hearts"], "https://cdn.simpleicons.org/duolingo/58CC02", "12", "duolingo-max-individual-12-months"),
    ("Super Duolingo Individual 12 Months", 8, 6, "Education", "Super Duolingo for 1 year. Learn quickly with no ads and unlimited hearts.", ["Ad-Free Learning", "Unlimited Hearts", "Personalized Practice", "Monthly Streak Repair"], "https://cdn.simpleicons.org/duolingo/58CC02", "12", "super-duolingo-individual-12-months"),
    ("Gemini Advanced Subscriptions", 10, 6, "AI Tools", "Access Google's most capable AI model, Gemini Advanced. Tackle highly complex tasks.", ["Gemini Advanced Access", "State-of-the-art Reasoning", "Google Ecosystem Integration", "Priority Processing"], "https://cdn.simpleicons.org/googlegemini/8E75B2", "1", "gemini-advanced-subscriptions")
]

ts_file_content = """export interface Review {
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
"""

for item in raw_items:
    name, base, markup, cat, desc, feats, img, dur, id = item
    final_price = base + markup
    orig_price = round(final_price * 1.5) # Fake original price
    
    feats_str = ",\n      ".join([f'"{f}"' for f in feats])
    
    ts_file_content += f"""  {{
    id: "{id}",
    name: "{name}",
    description: "{desc}",
    price: "${final_price}",
    originalPrice: "${orig_price}",
    image: "{img}",
    category: "{cat}",
    features: [
      {feats_str}
    ],
    reviews: [
      {{ user: "Verified Buyer", rating: 5, comment: "Fast and reliable global service! Perfect for my needs.", date: "2024-03-24" }}
    ],
    advantages: [
      {{ title: "Global Access", description: "Works perfectly in any region or country." }},
      {{ title: "Instant Delivery", description: "Get your product within minutes after purchase." }}
    ],
    blogLink: "/blog/premium-deals",
    whatsappNumber: "1234567890"
  }},
"""

ts_file_content += "];\n"

with open(r"c:\Users\pc gold\Desktop\Hobbies\FF\frontend\lib\deals-data.ts", "w", encoding="utf-8") as f:
    f.write(ts_file_content)

print("deals-data.ts successfully updated.")
