export interface CategoryStat {
  label: string;
  hours: string;
  color: string;
}

export interface KpiStat {
  label: string;
  value: string;
  sub: string;
}

export interface Project {
  name: string;
  glyph: string;
  meta: string;
  paragraphs: string[];
  highlights: string[];
  stack: string[];
  url: string;
  urlLabel: string;
  mock: {
    totalHours: string;
    goalHours: string;
    progressPercent: number;
    streakLabel: string;
    kpis: KpiStat[];
    categories: CategoryStat[];
  };
}

export const projects: Project[] = [
  {
    name: "TrackMyLang",
    glyph: "⌁",
    meta: "Founder · Full-stack · trackmylang.com",
    paragraphs: [
      "A local-first language tracker for serious learners — log immersion, Anki, and study sessions across 8 categories and 80+ subcategories for any language. Your hours live in your browser by default, with optional Google Drive sync and one-click CSV/JSON export.",
      "I designed and built the whole product end-to-end: the offline-first data layer, Anki integration, a CEFR progress roadmap, a media catalog and watch list, and a $3/mo Pro tier with six advanced analytics charts.",
    ],
    highlights: [
      "Local-first by default — sessions, journals, and stats stay in the browser; optional sync to a private Google Drive app folder.",
      "Free Anki integration pulls real review stats — cards studied, new cards, retention — alongside immersion hours.",
      "Progress roadmap maps hours to CEFR levels (A1–C2) with research-based, difficulty-adjusted estimates and switchable models.",
      "Pro analytics: six specialized charts — Productivity Punchcard, Activity Balance, Source ROI, Language Split, Habit Drift, and Media Lifespan.",
    ],
    stack: [
      "React",
      "TypeScript",
      "Tailwind CSS v4",
      "Vite",
      "Dexie / IndexedDB",
      "TanStack Query",
      "Recharts",
      "Stripe",
      "Google Drive API",
    ],
    url: "https://trackmylang.com",
    urlLabel: "Visit trackmylang.com",
    mock: {
      totalHours: "247",
      goalHours: "1,500",
      progressPercent: 16.5,
      streakLabel: "14 day streak",
      kpis: [
        { label: "DAILY AVERAGE", value: "38m", sub: "last 30 days" },
        { label: "THIS WEEK", value: "4h 25m", sub: "of 5h goal" },
      ],
      categories: [
        { label: "Watching", hours: "96h", color: "#FF9843" },
        { label: "Listening", hours: "61h", color: "#4ECDC4" },
        { label: "Reading", hours: "38h", color: "#6BCB77" },
        { label: "Studying", hours: "24h", color: "#FACC15" },
        { label: "Anki", hours: "28h", color: "#F97316" },
      ],
    },
  },
];
