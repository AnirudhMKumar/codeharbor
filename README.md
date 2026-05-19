```
 ,ad8888ba,                         88                        88
 d8"'    `"8b                        88                        88
d8'                                  88                        88
88              ,adPPYba,    ,adPPYb,88   ,adPPYba,            88aaaaaaaa88
88             a8"     "8a  a8"    `Y88  a8P_____88            88""""""88
Y8,            8b       d8  8b       88  8PP"""""""            88        88
 Y8a.    .a8P  "8a,   ,a8"  "8a,   ,d88  "8b,   ,aa            88        88
  `"Y8888Y"'    `"YbbdP"'    `"8bbdP"Y8   `"Ybbd8"'            88        88

                    Peer Code Review. No dashboard. No bureaucracy. Just code.
```

# CodeHarbor

Peer code review matching engine. Login with GitHub, find repos matching your stack and skill level, submit reviews, earn karma. Dual-mode: localStorage for dev, Supabase for production. Dark terminal aesthetic. GSAP rain.

## Quick Start

```bash
npm install
npm run dev        # localhost:5173
npm run build      # production build
npm test           # 23 unit tests
```

## Architecture

```
src/
├── context/        AuthProvider + Supabase OAuth
├── services/       localStorage ↔ Supabase persistence
├── components/     17 components, all terminal-themed
├── styles/         OKLch token system + component CSS
└── data/           Mock repos + activity feed
```

**Two modes** — set in `.env`:

| `VITE_AUTH_MOCK=true` | `VITE_AUTH_MOCK=false` |
|---|---|
| localStorage, instant login | Supabase + GitHub OAuth |

## Stack

React 19 · TypeScript · Vite · Supabase · Playwright · Vitest · GSAP

## Why

Every code review tool is a project management suite with a review feature bolted on. CodeHarbor flips it: review first, nothing else.

---

If this is useful, **star the repo**. It's the only karma that matters.
