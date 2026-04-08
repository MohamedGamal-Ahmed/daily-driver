# CLAUDE.md

## 1. Project Identity
- **Name:** daily-driver
- **One-line:** A personal productivity app for developers who feel overwhelmed by too many projects and don't know where to start each day.
- **Owner:** Mohamed Gamal (solo project, used daily by the owner)
- **Status:** Active development, MVP phase

## 2. The Problem It Solves
The user has multiple parallel projects (work + side projects + learning + content creation). Traditional dashboards show too much information and cause paralysis. The app's job is to answer ONE question every morning: "What should I work on right now?" It's NOT a generic task manager - it's a focus enforcer.

## 3. Core Philosophy (Non-Negotiable)
- Minimalism over features. If a feature doesn't help the user start working, it doesn't belong.
- Three modes only: Morning (plan), Focus (execute), Evening (review).
- The app forces decisions, it doesn't offer endless options.
- Built for daily use by ONE person - no multi-tenancy bloat.
- Quality over speed of delivery - this is built to last, not to ship fast.

## 4. Tech Stack
- Next.js: `15.5.14`
- React / React DOM: `19.1.0`
- TypeScript: `5.9.3`
- Tailwind CSS: `4.2.2` (v4 style)
- Prisma ORM (`@prisma/client` & `prisma`): `7.6.0`
- NextAuth: `5.0.0-beta.30`
- Zustand: `5.0.12`
- Zod: `4.3.6`
- Framer Motion: `12.38.0`
- date-fns: `4.1.0`
- react-hook-form: `7.72.1`
- @hookform/resolvers: `5.2.2`

## 5. Architecture: Feature-Sliced Design
```text
src/
├── app/       # Next.js routes only. NO business logic. Routes only render feature components.
├── features/  # Self-contained feature modules. Features NEVER import from each other.
├── shared/    # Cross-feature code (ui, lib, hooks, constants)
└── entities/  # Domain types and shared schemas
```
**Current features:** `auth`, `daily-plan`, `evening-review`, `focus-timer`, `projects`, `tasks`.

## 6. Hard Rules (must always follow)
1. NO business logic in `/src/app` routes.
2. Features NEVER import from other features - use `/shared` or `/entities`.
3. Every server action MUST validate input with Zod.
4. Every form MUST use `react-hook-form` + `zodResolver`.
5. Use TypeScript path aliases: `@/app`, `@/features`, `@/shared`, `@/entities`.
6. Use Server Actions, NOT API routes (unless absolutely necessary).
7. Use Server Components by default, `"use client"` only when needed.
8. NO `any` types - if you need `any`, stop and ask.
9. NO `console.log` in committed code.
10. NO inline styles - use Tailwind classes.

## 7. Design System: "Editorial Terminal"
Aesthetic: The Economist magazine meets developer terminal. Dark, warm, editorial.

**Tokens:**
- `--bg-primary`: `#0a0a0a`
- `--bg-secondary`: `#141414`
- `--bg-tertiary`: `#1c1c1c`
- `--text-primary`: `#f5f1e8`
- `--text-secondary`: `#a8a29e`
- `--text-tertiary`: `#57534e`
- `--app-accent`: `#ff5722` (volcanic orange, used sparingly)
- `--app-border`: `#262626`
- `--success`: `#84cc16`

**Fonts:**
- `Fraunces` (with optical sizing): Display and large headings.
- `Inter Tight`: UI, body text, functional labels.
- `JetBrains Mono`: Monospaced data, timestamps, version numbers.

**Visual Flair:**
- Film grain overlay via fixed SVG `fractalNoise` in `layout.tsx` for a physical texture feel.

**BANNED:**
- NO regular Inter (use Inter Tight only).
- NO purple gradients.
- NO generic shadcn defaults without customization.
- NO emoji icons in UI (only allowed in project/data icons).
- NO rounded-full buttons (use `rounded-sm` or sharp defaults).

## 8. Database Schema Overview
- **User** has many **Projects**, **Tasks**, **DailyPlans**, **FocusSessions**.
- **Project** has many **Tasks**.
- **Task** has many **FocusSessions** and relates to **DailyPlanItems**.
- **DailyPlan** has many **DailyPlanItems** (which reference **Tasks**).
- **DailyPlan** uniqueness constraint enforces one per User per Date.

## 9. Current State

### ✅ Built
- Basic Feature-Sliced setup and Aliases logic working.
- Design System tokens, layout typography, and overlay rendering safely.
- NextAuth working with Google + Guest logic locally.
- Full Prisma Schema implemented and Migration executed cleanly locally.
- `safe-action.ts` Zod Wrapper successfully validated and typed.
- Homepage and Base Dashboard UI routing active.
- Google OAuth login tested end-to-end successfully.
- Dashboard route protected and rendering correctly.
- Dedicated database user with proper grants and schema ownership.
- **Phase 2: Projects + Tasks CRUD** fully implemented:
  - Zod schemas for Projects and Tasks (`createProjectSchema`, `updateProjectSchema`, `createTaskSchema`, `updateTaskSchema`, `updateTaskStatusSchema`).
  - All server actions use `safeAction` wrapper (create, update, archive, delete for Projects; create, update, updateStatus, delete for Tasks).
  - All forms use `react-hook-form` + `zodResolver`.
  - Dashboard layout with fixed sidebar, Fraunces wordmark, NavLink active tracking.
  - Projects page with card grid, create/edit dialogs, archive/delete actions.
  - Project detail page with tasks grouped by status (TODO, IN_PROGRESS, DONE).
  - Task rows with status cycling checkboxes, edit dialog, delete action.
  - All shadcn base components (`dialog`, `popover`, `button`, `checkbox`, `textarea`, `label`) restyled to Editorial Terminal tokens.
  - Global `not-found.tsx` page.
   - i18n-ready: All Phase 2 user-facing strings extracted to `/src/shared/constants/strings.ts`. Zero hardcoded strings remain in components.
- **Phase 3: Daily Planner + Reflection UI**:
  - `/today` page with 60/40 CSS grid layout (Morning Planning left, Reflection right).
  - Morning Intention input with helper text.
  - Today's Focus section with visual indent (pl-8) showing hierarchy.
  - Daily Reflection panel with:
    - InProgressTask: Shows current IN_PROGRESS task with focus minutes.
    - CompletedToday: Shows tasks completed today (max 5, + "and X more").
    - WeekProgress: Animated progress bar for weekly picks completion.
    - Streak: Consecutive days counter with "personal best" notice at 7+ days.
  - All reflection strings extracted to `TODAY_STRINGS.reflection` in strings.ts.
  - Reflection queries in `/src/features/daily-plan/queries/reflection.queries.ts`.

### 🔄 In Progress
- Phase 2 polish and QA

### 📋 Planned (in order)
- **Phase 3:** Daily Planner (morning mode)
- **Phase 4:** Focus Timer (Pomodoro)
- **Phase 5:** Evening Review
- **Phase 6:** Stats & Insights
- **Future:** News integration, GitHub activity, Habits tracking

## 10. How to Work on This Project

### When asked to add a feature:
1. Create a new folder under `/src/features/{feature-name}`.
2. Follow the standard sub-structure (`components`, `hooks`, `actions`, `schemas`, `lib`).
3. Add server actions with Zod validation.
4. Export only what's needed via an `index.ts`.
5. Update `CLAUDE.md` "Current State" section.

### When asked to modify existing code:
1. Read the file completely first.
2. Check if changes affect other features (they shouldn't, by design).
3. Update types if data shape changes.
4. Run `npm run build` to verify correctness.

### When unsure:
- Ask BEFORE writing code, not after.
- Default to less code, not more.
- Default to deleting features, not adding.

## 11. Commands
- `npm run dev`
- `npm run build`
- `npm run lint`
- `npx prisma migrate dev`
- `npx prisma studio`

## 12. Environment
- **OS:** Windows 11 + PowerShell
- **Editor:** VS Code
- **Database:** PostgreSQL 16 local on port `5434`
- **Database name:** `daily_driver`
- **Database user:** `daily_driver_user` (NOT the postgres superuser)
- **Connection string:** `postgresql://daily_driver_user:123456@localhost:5434/daily_driver`
- **Node version:** v22.18.0
- **Package manager:** npm

## 12.1 Known Local Quirks
- **Multiple PostgreSQL instances installed:** versions 15, 16, and 18 all run simultaneously on different ports. This project uses ONLY PostgreSQL 16 on port 5434. Never assume the default port 5432.
- **DCMS coexistence:** The DCMS_Local database also lives on the same instance (port 5434) but uses the `postgres` superuser with a different password (`P@ssw00rd`). Each project has its own dedicated user to prevent password conflicts.
- **User isolation principle:** Never use the `postgres` superuser for application connections. Always create a dedicated user per project with grants only on its own database.
- **Git Bash dependency:** Claude Code on Windows requires Git Bash via `CLAUDE_CODE_GIT_BASH_PATH` environment variable.

## 13. Owner Context (important for tone and decisions)
- Mohamed is a full-stack dev working at Arab Contractors on a .NET 8 project (DCMS).
- He runs a public Arabic LinkedIn series teaching how to build projects from scratch.
- He prefers: concise communication, Arabic/English mix, no fluff, ready-to-paste prompts.
- He works across multiple AI tools (Claude, Cursor, OpenCode).
- He values: clean architecture, scalability, maintainability over speed.
- This project might become Project #6 in his public series later - so quality matters.

## 14. Anti-Patterns (things to never do in this project)
- Don't suggest adding analytics, tracking, or telemetry.
- Don't suggest moving to a different framework.
- Don't suggest adding "AI features" that require external API costs.
- Don't add libraries without asking - we have a curated stack.
- Don't create components in `/src/app` - components live in features.
- Don't write tests in this phase (we'll add them in Phase 6).
- Don't add internationalization - app is English UI for now.
- Don't add a settings page until we actually need settings.