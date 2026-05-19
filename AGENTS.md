# PROJECT KNOWLEDGE BASE

**Generated:** 2026-05-19
**Commit:** N/A (no git repo)
**Branch:** N/A

## OVERVIEW
CodeHarbor — peer code review matching engine. Vite + React 19 + TypeScript SPA with dual-mode backend (localStorage mock ↔ Supabase production). Dark terminal aesthetic with OKLch color system, GSAP rain animation.

## STRUCTURE
```
Ascii_art_gen/
├── src/
│   ├── App.tsx                          # Main app: auth → dashboard → review routing
│   ├── types.ts                         # TypeScript interfaces (Repo, User, SavedReview, KarmaTransaction)
│   ├── components/                      # 17 React components
│   │   ├── AuthView.tsx                 # Login screen with ASCII anchor logo
│   │   ├── DashboardView.tsx            # Repo grid + activity feed + matcher integration
│   │   ├── SubmissionView.tsx           # Review form with checklist + feedback textarea
│   │   ├── Navbar.tsx                   # Top nav with brand, links, karma, prefs, avatar
│   │   ├── KarmaBreakdown.tsx           # Karma dropdown reading from transaction log
│   │   ├── StatsBar.tsx                 # 4-column stats grid (reviews, karma, streak, score)
│   │   ├── PreferencesDropdown.tsx      # Language chips + difficulty cycle
│   │   ├── ActivityFeed.tsx             # Merges persisted reviews with mock activity
│   │   ├── SortDropdown.tsx             # Sort by recent/karma/stars/difficulty
│   │   ├── RepoCard.tsx                 # Individual repo card with stats + actions
│   │   ├── SkeletonCard.tsx             # Loading placeholder for repo grid
│   │   ├── EmptyState.tsx               # No-results state
│   │   ├── Hovercard.tsx                # User info popup with arrow flip
│   │   ├── ToastContainer.tsx           # Toast notifications with enter/exit animations
│   │   ├── FlowerLoader.tsx             # Loading spinner cycling ✽✾✿❀❁
│   │   ├── Rain.tsx                     # GSAP matrix rain background
│   │   └── AsciiDivider.tsx             # ASCII art section divider
│   ├── context/
│   │   └── AuthContext.tsx              # AuthProvider + useAuth hook (dual-mode: mock/Supabase)
│   ├── services/
│   │   ├── auth.ts                      # Mock auth service with MOCK_USERS array
│   │   ├── persistence.ts               # localStorage CRUD (user, reviews, karma txns, prefs)
│   │   ├── matcher.ts                   # Repo matching algorithm (language + difficulty filter)
│   │   ├── supabase.ts                  # Supabase client with null-safe initialization
│   │   ├── supabase-persistence.ts      # Async Supabase CRUD operations
│   │   ├── database.types.ts            # TypeScript types for Supabase schema
│   │   ├── auth.test.ts                 # 4 unit tests
│   │   ├── persistence.test.ts          # 11 unit tests
│   │   └── matcher.test.ts              # 8 unit tests
│   ├── data/
│   │   └── mock.ts                      # REPOS (8), RECENT_ACTIVITY (6), REVIEW_CHECKLIST (6)
│   └── styles/
│       ├── tokens.css                   # OKLch design tokens, spacing, typography
│       └── components.css               # All component CSS (~1500 lines)
├── e2e/
│   └── codeharbor.spec.ts               # 5 Playwright E2E tests (4 passing, 1 skipped)
├── supabase/
│   ├── schema.sql                       # DB migration (users, prefs, reviews, karma_txns + RLS)
│   └── SETUP.md                         # Step-by-step Supabase + GitHub OAuth setup
├── .env                                 # Environment variables (VITE_AUTH_MOCK=true by default)
├── .env.example                         # Template for new environments
├── vite.config.ts                       # Vite configuration
├── vitest.config.ts                     # Vitest configuration (jsdom, globals)
├── playwright.config.ts                 # Playwright E2E configuration
├── package.json                         # Dependencies + scripts
└── AGENTS.md                            # This file
```

## WHERE TO LOOK
| Task | Location | Notes |
|------|----------|-------|
| View routing | `App.tsx` | State-driven: `auth` → `dashboard` → `review` with FlowerLoader transitions |
| Auth flow | `context/AuthContext.tsx` | Dual-mode: mock (localStorage) or Supabase OAuth |
| Data persistence | `services/persistence.ts` (mock) / `services/supabase-persistence.ts` (prod) | CRUD for user, reviews, karma txns, prefs |
| Repo matching | `services/matcher.ts` | Filter by languages[] + maxDifficulty, sort by lang→difficulty |
| User preferences | `components/PreferencesDropdown.tsx` | Language chips toggle + difficulty cycle (easy→medium→hard) |
| Karma system | `services/persistence.ts` + `components/KarmaBreakdown.tsx` | Transaction log, computed via `computeKarma()` |
| Styles/tokens | `styles/tokens.css` | OKLch variables, 4px spacing grid, typography scale |
| Component CSS | `styles/components.css` | ~1500 lines, BEM naming, staggered animations |
| Mock data | `data/mock.ts` | 8 repos, 6 activity items, 6 checklist items |

## CONVENTIONS
- BEM-ish CSS naming: `block__element--modifier`
- 4px spacing grid (`--space-1` through `--space-16`)
- OKLch color space exclusively (no hex/rgb)
- Staggered CSS animations via `.stagger-N` classes (N=1..8)
- Dual-mode architecture: `VITE_AUTH_MOCK=true` → localStorage, `false` → Supabase
- Async persistence layer mirrors sync localStorage API for easy switching

## COMMANDS
```bash
npm run dev        # Start dev server (port 5173)
npm run build      # Type-check + production build (tsc -b && vite build)
npm run test       # Run vitest unit tests
npm run test:watch # Run vitest in watch mode
npm run test:e2e   # Run Playwright E2E tests
npm run preview    # Preview production build
```

## NOTES
- **Phase 1 ✅**: Migrated from single HTML file to Vite + TypeScript, 17 components extracted
- **Phase 2 ✅**: Auth context, karma transaction log, matching algorithm + preferences UI
- **Phase 3 ✅**: Supabase backend integration, GitHub OAuth (PKCE), dual-mode persistence
- **Phase 4 ✅**: 23 unit tests (vitest) + 4 E2E tests (Playwright) passing
- **Phase 5 ⏳**: Deployment (Vercel) — not yet started
- Auth is mock by default (`VITE_AUTH_MOCK=true` in `.env`)
- Karma computed from transaction log, not stored as counter
- Preferences persist across sessions (localStorage or Supabase)
- 8 hardcoded repos across 8 languages (Python, Java, JS, Rust, Go, TS, SQL, Swift)
- `codeharbor-terminal.html` is the original file — no longer used
