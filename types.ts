export interface Trend {
  title: string;
  source: string;
  url: string;
  category: string;
  timestamp: string;
  popularity: number;
  region: string;
  language: string;
  source_icon?: string;
  snippet?: string; // New field for context
  // New Fields
  engagement_metrics?: {
    likes: number;
    shares: number;
    comments: number;
    views: number;
  };
  growth_rate?: string; // e.g., "Explosive", "Fast", "Steady"
  content_type?: 'Article' | 'Video' | 'Post' | 'Thread';
}

export interface ScraperParams {
  sources: string[];
  keywords: string[];
  category: string; // New
  region: string;
  limit: number;
  timeframe: string;
  language: string;
  exclude_sources: string[];
}

export const AVAILABLE_SOURCES = [
  "Twitter/X", "TikTok", "Reddit", "Google News", "YouTube", "Instagram", "LinkedIn", "HackerNews"
];

export const CATEGORIES = [
  "All", "Tech & AI", "Viral & Meme", "Finance & Crypto", "Politics", "Entertainment", "Sports", "Lifestyle"
];

export const REGIONS = [
  "Global", "US", "Europe", "Asia", "South America", "Africa", "Oceania"
];

export const TIMEFRAMES = [
  "1h", "6h", "12h", "24h", "7d", "30d"
];

export const LANGUAGES = [
  { code: "en", name: "English" },
  { code: "es", name: "Spanish" },
  { code: "fr", name: "French" },
  { code: "de", name: "German" },
  { code: "zh", name: "Chinese" },
  { code: "jp", name: "Japanese" }
];