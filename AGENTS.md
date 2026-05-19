# PROJECT KNOWLEDGE BASE

**Generated:** 2026-05-19
**Commit:** N/A (no git repo — see `https://github.com/AnirudhMKumar/codeharbor`)
**Branch:** N/A

## OVERVIEW
CodeHarbor — peer code review matching engine. Vite + React 19 + TypeScript SPA with dual-mode backend (localStorage mock ↔ Supabase production). Dark terminal aesthetic with OKLch color system, GSAP rain animation.

Supabase connection is LIVE (`VITE_AUTH_MOCK=false` in `.env`). GitHub OAuth configured on Supabase project `bttgmmxzteksizqlybfk`. Schema at `supabase/schema.sql` — 4 tables (users, user_preferences, reviews, karma_transactions) with RLS.

## STRUCTURE
```
Ascii_art_gen/
├── src/
│   ├── App.tsx                          # Main app: auth → dashboard → review routing
│   ├── types.ts                         # TypeScript interfaces (Repo, User, SavedReview, KarmaTransaction, Toast, etc.)
│   ├── main.tsx                         # Entry point, imports CSS, renders App
│   ├── components/                      # 18 React components (no separate RepoCard — inlined in DashboardView)
│   │   ├── AuthView.tsx                 # Login screen with interactive ASCII background
│   │   ├── DashboardView.tsx            # Repo grid + inline cards + activity feed + matcher integration
│   │   ├── SubmissionView.tsx           # Review form with checklist + feedback textarea
│   │   ├── Navbar.tsx                   # Top nav with brand, karma dropdown, prefs, avatar
│   │   ├── KarmaBreakdown.tsx           # Karma dropdown reading from transaction log (localStorage)
│   │   ├── StatsBar.tsx                 # 4-column stats grid (ALL VALUES HARDCODED)
│   │   ├── PreferencesDropdown.tsx      # Language chips + difficulty cycle
│   │   ├── ActivityFeed.tsx             # Merges persisted reviews with mock activity
│   │   ├── SortDropdown.tsx             # Sort by recent/karma/stars/difficulty
│   │   ├── SkeletonCard.tsx             # Loading placeholder for repo grid
│   │   ├── EmptyState.tsx               # No-results state with filter message + clear button
│   │   ├── Hovercard.tsx                # User info popup with arrow flip (NEVER RENDERS — hoverPos never set)
│   │   ├── ToastContainer.tsx           # Toast notifications with enter/exit animations
│   │   ├── FlowerLoader.tsx             # Loading spinner cycling ✽✾✿❀❁ (150ms per frame)
│   │   ├── Rain.tsx                     # GSAP matrix rain background (NOT rendered in App.tsx)
│   │   ├── AsciiDivider.tsx             # ASCII art section divider (╠═══╣)
│   │   ├── AsciiBackground.tsx          # Interactive ASCII art on login with character-level hover scramble
│   │   └── ReviewChecklist.tsx          # Clickable checklist items
│   ├── context/
│   │   └── AuthContext.tsx              # AuthProvider + useAuth hook (dual-mode: mock/Supabase)
│   ├── services/
│   │   ├── auth.ts                      # Mock auth service with MOCK_USERS array (4 users)
│   │   ├── persistence.ts               # localStorage CRUD (user, reviews, karma txns, prefs)
│   │   ├── supabase.ts                  # Supabase client with null-safe initialization
│   │   ├── supabase-persistence.ts      # Async Supabase CRUD (auto-creates user row on first OAuth login)
│   │   ├── matcher.ts                   # Repo matching algorithm (language + difficulty filter)
│   │   ├── database.types.ts            # TypeScript types for Supabase schema
│   │   ├── auth.test.ts                 # 4 unit tests
│   │   ├── persistence.test.ts          # 11 unit tests
│   │   └── matcher.test.ts              # 8 unit tests
│   ├── data/
│   │   └── mock.ts                      # REPOS (8), RECENT_ACTIVITY (6), REVIEW_CHECKLIST (6), FLOWER_FRAMES, ASCII art
│   └── styles/
│       ├── tokens.css                   # OKLch design tokens (63 lines), spacing 4px grid, typography scale
│       └── components.css               # All component CSS (~1546 lines), BEM naming
├── e2e/
│   └── codeharbor.spec.ts               # 5 Playwright E2E tests (4 passing, 1 skipped — persistence race)
├── supabase/
│   ├── schema.sql                       # DB migration (users, user_preferences, reviews, karma_transactions + RLS + triggers)
│   └── SETUP.md                         # Step-by-step Supabase + GitHub OAuth setup
├── .env                                 # LIVE Supabase creds + VITE_AUTH_MOCK=false
├── .env.example                         # Template with empty placeholders
├── .gitignore                           # Excludes .env, .omo/, dist, node_modules, .playwright-mcp/, test artifacts
├── vite.config.ts                       # Vite + React plugin
├── vitest.config.ts                     # Vitest (jsdom, globals, test patterns)
├── playwright.config.ts                 # Playwright (Chromium, dev server auto-start, env vars)
├── package.json                         # React 19, Supabase JS v2, GSAP, Playwright, Vitest
└── AGENTS.md                            # This file
```

## WHERE TO LOOK
| Task | Location | Notes |
|------|----------|-------|
| View routing | `App.tsx` | State-driven: `auth` → `dashboard` → `review` with FlowerLoader transitions |
| Auth flow | `context/AuthContext.tsx` | Dual-mode: mock (localStorage) or Supabase OAuth. `try/finally` ensures loading always resolves. |
| Data persistence | `services/persistence.ts` (mock, sync) / `services/supabase-persistence.ts` (prod, async) | CRUD for user, reviews, karma txns, prefs |
| Repo matching | `services/matcher.ts` | `matchRepos()` — filter by languages[] + maxDifficulty, sort by lang→difficulty |
| User preferences | `components/PreferencesDropdown.tsx` | Language chips toggle + difficulty cycle (easy→medium→hard) |
| Karma system | `services/persistence.ts` + `components/KarmaBreakdown.tsx` | Transaction log, computed via `computeKarma(username)` |
| OAuth integration | `services/supabase.ts` + `context/AuthContext.tsx` | GitHub OAuth via Supabase PKCE flow. Auto-creates user row on first login |
| Styles/tokens | `styles/tokens.css` | 13 OKLch variables, 4px spacing grid (--space-1 through --space-16), 8 font sizes |
| Component CSS | `styles/components.css` | ~1546 lines, BEM naming, staggered `.stagger-N` animations, z-index: 10→100000 |
| Mock data | `data/mock.ts` | 8 repos, 6 activity items, 6 checklist items, flower frames, ASCII art |

## CONVENTIONS
- BEM-ish CSS naming: `block__element--modifier`
- 4px spacing grid (`--space-1` through `--space-16`)
- OKLch color space exclusively (no hex/rgb) — though 25+ hardcoded OKLch values exist in components.css
- Staggered CSS animations via `.stagger-N` classes (N=1..8)
- Dual-mode architecture: `VITE_AUTH_MOCK=true` → localStorage (sync), `false` → Supabase (async)
- Async persistence layer mirrors sync localStorage API for easy switching (except `computeKarmaFromTransactions` — bug: no username filter)

## COMMANDS
```bash
npm run dev        # Start dev server (port 5173)
npm run build      # Type-check + production build (tsc -b && vite build) — 83 modules, ~263ms
npm run test       # Run vitest unit tests (23 tests, 3 files)
npm run test:watch # Run vitest in watch mode
npm run test:e2e   # Run Playwright E2E tests (4 pass, 1 skipped)
npm run preview    # Preview production build
```

## KNOWN BUGS & ISSUES

| # | Severity | Area | Issue |
|---|----------|------|-------|
| 1 | **HIGH** | `Hovercard.tsx` | `hoverPos` state in App.tsx is never populated — no `onMouseMove` handler sets it. Hovercard never renders. |
| 2 | **MED** | `suppabase-persistence.ts` | `computeKarmaFromTransactions()` lacks username filter — sums ALL transactions, unlike `computeKarma()` in persistence.ts which filters by `username` |
| 3 | **MED** | `components.css` | 25+ hardcoded OKLch values (shadows, badge backgrounds, button states) not using CSS variables |
| 4 | **MED** | `Rain.tsx` | No `resize` event listener — GSAP rain animation breaks on window resize. Direct DOM manipulation bypasses React. |
| 5 | **MED** | `AsciiBackground.tsx` | `handleMouseMove` depends on `grid` state in `useCallback` — recreates every mouse move, causing performance churn. `charElementsRef` populated but never read. |
| 6 | **MED** | `StatsBar.tsx` | All four stats (47 reviews, 185 karma, 12 streak, 4.6 score) are hardcoded. `user` prop is destructured as `_user` — unused. |
| 7 | **MED** | `components.css` | No responsive breakpoints — layout breaks on mobile. No `@media` queries at all. |
| 8 | **LOW** | `KarmaBreakdown.tsx` | Falls back to hardcoded mock stats (142 upvotes, 12-day streak) when no transactions exist. These values are never updated. |
| 9 | **LOW** | `ActivityFeed.tsx` | Uses `key={i}` on merged list — unstable keys cause unnecessary re-renders when items reorder. |
| 10 | **LOW** | `Navbar.tsx` | "My Reviews" and "Submissions" nav links have no click handlers — no-ops. |
| 11 | **LOW** | `App.tsx` | AuthView can render twice briefly on auth resolve — both `view === "auth"` conditional and `!user` early return |
| 12 | **LOW** | `auth.ts` | `logout()` is a no-op. User persists in localStorage after "logout" in mock mode. |
| 13 | **LOW** | `persistence.ts` | `clearAll()` exported but never called. Dead code. |
| 14 | **LOW** | `supabase.ts` | `isSupabaseConfigured()` exported but never called. Dead code. |
| 15 | **LOW** | `supabase-persistence.ts` | 14 `as any` casts bypassing TypeScript's Database type definitions |

## PHASES

| Phase | Status | Description |
|-------|--------|-------------|
| 1 | ✅ Complete | Migrated from single HTML to Vite + TypeScript, 18 components extracted |
| 2 | ✅ Complete | Auth context, karma transaction log, matching algorithm + preferences UI |
| 3 | ✅ Complete | Supabase backend, GitHub OAuth (PKCE), dual-mode persistence, auto-create user row on first login |
| 4 | ✅ Complete | 23 Vitest unit tests, 4 Playwright E2E tests passing |
| 5 | ⏳ Not started | Vercel deployment — configure build settings, env vars, CI/CD |

## KEY IMPLEMENTATION DETAILS

- **Auth flow (Supabase)**: `AuthContext.tsx` → `getSession()` + `onAuthStateChange()` listener. Both wrapped in `try/finally` to guarantee `setIsLoading(false)`. When `getSupabaseUser()` finds no row in `public.users` for an authenticated auth user, it auto-creates one using GitHub metadata (`user.user_metadata.user_name`).
- **Persistence keys (mock)**: `codeharbor_user_v1`, `codeharbor_reviews_v1`, `codeharbor_karma_txns_v1`, `codeharbor_prefs_v1`
- **Supabase schema**: 4 tables — `users`, `user_preferences`, `reviews`, `karma_transactions`. RLS enabled with policies. Auto-`updated_at` triggers on `users` and `user_preferences`.
- **Karma**: Computed from transaction log via `computeKarma(username)` — not stored as a counter. Enables auditing.
- **Matching algorithm**: `matchRepos(repos, prefs)` → filters by `languages[]` + `maxDifficulty`, sorts by lang match → difficulty. 8 hardcoded repos across 8 languages.
- **Build output**: 83 modules, 26.54 KB CSS, ~421 KB JS (gzipped: 4.8 KB + 119 KB)

## DATA FLOW

```
AppContent (App.tsx)
├── AuthContext (useAuth)
│   ├── Mock: auth.ts + persistence.ts → localStorage (sync)
│   └── Prod:  supabase.ts → supabase-persistence.ts (async)
├── AuthView → AsciiBackground (interactive login background)
├── DashboardView
│   ├── Navbar → KarmaBreakdown + PreferencesDropdown
│   ├── StatsBar (HARDCODED)
│   ├── SortDropdown → SortOption
│   ├── [inline repo cards] → matchRepos(REPOS, prefs)
│   └── ActivityFeed → reviews[] + RECENT_ACTIVITY
├── SubmissionView
│   ├── Navbar + AsciiDivider
│   └── ReviewChecklist → REVIEW_CHECKLIST
└── [Persistent] Hovercard (NEVER RENDERS) + ToastContainer
```

## RELEVANT FILES INDEX
- `src/App.tsx` — View routing, data loading, review submission, toast system
- `src/context/AuthContext.tsx` — Dual-mode auth (mock localStorage or Supabase OAuth with GitHub)
- `src/services/auth.ts` — Mock auth service with MOCK_USERS (4 users: YO, DR, AL, MI)
- `src/services/persistence.ts` — localStorage CRUD for user, reviews, karma txns, prefs
- `src/services/supabase.ts` — Supabase client (null-safe when URL missing)
- `src/services/supabase-persistence.ts` — Async Supabase CRUD mirroring localStorage API
- `src/services/matcher.ts` — `matchRepos()`, `UserPreferences`, `DEFAULT_PREFS`
- `src/services/database.types.ts` — TypeScript types for Supabase schema
- `src/types.ts` — All interfaces (Repo, User, SavedReview, KarmaTransaction, Toast, etc.)
- `src/components/AsciiBackground.tsx` — Interactive ASCII art background with hover scramble
- `src/components/AuthView.tsx` — Login screen using AsciiBackground
- `src/components/DashboardView.tsx` — Repo grid powered by matchRepos, inline cards
- `src/components/KarmaBreakdown.tsx` — Reads from transaction log (localStorage only), shows earned this week
- `src/components/StatsBar.tsx` — Hardcoded stats — NO real user data
- `src/components/Hovercard.tsx` — Never renders (hoverPos never initialized)
- `src/components/Rain.tsx` — GSAP rain — NOT rendered in App.tsx (possible dead component)
- `src/styles/tokens.css` — OKLch design tokens (63 lines)
- `src/styles/components.css` — All component CSS (~1546 lines)
- `src/data/mock.ts` — REPOS (8), RECENT_ACTIVITY (6), REVIEW_CHECKLIST (6)
- `supabase/schema.sql` — Database migration (4 tables + RLS + triggers)
- `supabase/SETUP.md` — Step-by-step Supabase + GitHub OAuth setup guide
