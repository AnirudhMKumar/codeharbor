import type { Repo, ActivityItem, ChecklistItem } from '../types';

export const REPOS: Repo[] = [
  {
    id: 1,
    name: "Manufacturing-Output-Predictor",
    lang: "Python",
    langIcon: "PY",
    desc: "Review data ingestion and EDA pipeline efficiency for IoT sensor streams.",
    karma: 25,
    stars: 142,
    forks: 23,
    updated: "2h ago",
    difficulty: "medium",
    timeEstimate: "~45 min"
  },
  {
    id: 2,
    name: "Full-Stack-Java-ECommerce",
    lang: "Java",
    langIcon: "JV",
    desc: "Validate Spring Boot backend architecture and payment gateway integration.",
    karma: 25,
    stars: 89,
    forks: 31,
    updated: "5h ago",
    difficulty: "hard",
    timeEstimate: "~60 min"
  },
  {
    id: 3,
    name: "Vite-React-AI-Dashboard",
    lang: "JavaScript",
    langIcon: "JS",
    desc: "Fix component rendering bottlenecks in real-time chart updates.",
    karma: 10,
    stars: 234,
    forks: 47,
    updated: "1d ago",
    difficulty: "easy",
    timeEstimate: "~20 min"
  },
  {
    id: 4,
    name: "Rust-KV-Store",
    lang: "Rust",
    langIcon: "RS",
    desc: "Audit concurrent access patterns and lock-free queue implementation.",
    karma: 40,
    stars: 567,
    forks: 89,
    updated: "3h ago",
    difficulty: "hard",
    timeEstimate: "~90 min"
  },
  {
    id: 5,
    name: "Go-Microservice-Auth",
    lang: "Go",
    langIcon: "GO",
    desc: "Review JWT refresh token rotation and OAuth2 PKCE flow.",
    karma: 30,
    stars: 312,
    forks: 56,
    updated: "8h ago",
    difficulty: "medium",
    timeEstimate: "~40 min"
  },
  {
    id: 6,
    name: "TypeScript-Design-Tokens",
    lang: "TypeScript",
    langIcon: "TS",
    desc: "Validate token pipeline — Figma sync, CSS variable generation, type safety.",
    karma: 15,
    stars: 178,
    forks: 22,
    updated: "12h ago",
    difficulty: "easy",
    timeEstimate: "~15 min"
  },
  {
    id: 7,
    name: "PostgreSQL-Query-Optimizer",
    lang: "SQL",
    langIcon: "SQL",
    desc: "Analyze query plans and index strategies for high-cardinality tables.",
    karma: 35,
    stars: 445,
    forks: 67,
    updated: "1d ago",
    difficulty: "hard",
    timeEstimate: "~75 min"
  },
  {
    id: 8,
    name: "SwiftUI-Onboarding-Flow",
    lang: "Swift",
    langIcon: "SW",
    desc: "Review animation timing, haptic feedback patterns, and accessibility.",
    karma: 20,
    stars: 96,
    forks: 14,
    updated: "6h ago",
    difficulty: "medium",
    timeEstimate: "~30 min"
  }
];

export const RECENT_ACTIVITY: ActivityItem[] = [
  { user: "MK", username: "mknair", action: "completed review on", repo: "Rust-KV-Store", karma: "+40", time: "12m ago" },
  { user: "SR", username: "sarahchen", action: "claimed", repo: "Go-Microservice-Auth", karma: "", time: "28m ago" },
  { user: "JD", username: "jdoe", action: "completed review on", repo: "TypeScript-Design-Tokens", karma: "+15", time: "1h ago" },
  { user: "AL", username: "alexriviere", action: "completed review on", repo: "PostgreSQL-Query-Optimizer", karma: "+35", time: "2h ago" },
  { user: "PK", username: "priyak", action: "claimed", repo: "Manufacturing-Output-Predictor", karma: "", time: "3h ago" },
  { user: "TN", username: "tnakamura", action: "completed review on", repo: "Vite-React-AI-Dashboard", karma: "+10", time: "4h ago" },
];

export const REVIEW_CHECKLIST: ChecklistItem[] = [
  { id: "architecture", label: "Architecture & design patterns" },
  { id: "readability", label: "Code readability & naming" },
  { id: "error-handling", label: "Error handling & edge cases" },
  { id: "performance", label: "Performance considerations" },
  { id: "testing", label: "Test coverage & quality" },
  { id: "security", label: "Security & input validation" },
];

export const ANCHOR_ASCII = `
          .
         / \\
        /   \\
       /_____\\
      ║       ║
      ║   O   ║
      ║       ║
  ╔═══╩═══════╩═══╗
  ║               ║
  ╚═╗           ╔═╝
    ║           ║
    ║   ║   ║   ║
    ║   ║   ║   ║
    ╚═══╩═══╩═══╝
       ⚓ ⚓ ⚓
        `;

export const FLOWER_FRAMES = ["✽", "✾", "✿", "❀", "❁"];
