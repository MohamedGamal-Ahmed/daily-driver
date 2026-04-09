# Prototype Migration Design
**Date:** 2026-04-09  
**Source:** `your-command-center-main` (Vite + React prototype)  
**Target:** `Daily-Driver` (Next.js 15, FSD architecture)

---

## Scope

Migrate all reusable UI/logic from the prototype into the main Daily-Driver project. The prototype uses mock data; the target uses Prisma + PostgreSQL. This migration covers:

1. CSS Design System additions
2. FocusTimer feature (Phase 4 — current branch)
3. HabitTracker feature (new Prisma model required)
4. GitHubActivity component (mock data, real API is future)
5. NewsFeedWidget component (mock data, real RSS is future)
6. CommandPalette (Ctrl+K, navigation + quick actions)
7. ProgressRings + DeepWorkScore components

---

## 1. CSS Design System

**File:** `src/app/globals.css`

Add missing CSS custom properties:
```css
--volcanic-glow: #ff7043;   /* lighter orange for hover */
--ember: #ff9800;           /* amber accent */
--terminal-green: #84cc16;  /* alias for --success */
--deep-work: #29b6f6;       /* blue for deep focus state */
```

Add missing utilities:
```css
.glow-volcanic   /* box-shadow: 0 0 20px -5px volcanic/40 */
.glow-ember      /* box-shadow: 0 0 15px -5px ember/30 */
.animate-pulse-glow  /* keyframe: timer running animation */
.animate-blink       /* keyframe: cursor blink */
```

---

## 2. FocusTimer Feature

**Location:** `src/features/focus-timer/`

### Prisma
No new models needed — uses existing `FocusSession` model.

### Structure
```
src/features/focus-timer/
├── components/
│   ├── FocusTimer.tsx        ← core timer (Pomodoro + Stopwatch)
│   ├── DeepWorkScore.tsx     ← daily stats card
│   ├── ProgressRings.tsx     ← 3 SVG progress rings
│   └── CurrentTaskCard.tsx   ← IN_PROGRESS task with last context note
├── actions/
│   └── focus-session.actions.ts  ← startSession, endSession (safeAction + Zod)
├── queries/
│   └── focus-session.queries.ts  ← getDailyStats, getActiveSessions
├── schemas/
│   └── focus-session.schemas.ts  ← Zod schemas
└── index.ts
```

### FocusTimer Component Behavior
- Two modes: Pomodoro (25min focus / 5min break) and Stopwatch (counts up)
- Task selector: dropdown of current user's IN_PROGRESS tasks (from DB)
- Sound notification via Web Audio API on Pomodoro completion
- Pomodoro dots (4 dots, fills per completed pomodoro)
- "Deep Work" badge appears at 25+ minutes in Stopwatch mode
- On Stop/Pause: shows "Context Preservation" textarea → saves `statusNote` to FocusSession
- Progress ring SVG inside the timer display for Pomodoro mode

### DeepWorkScore
- Reads today's FocusSessions from DB
- Calculates: deepWorkScore (0-100), totalFocusMinutes, deepWorkMinutes, tasksCompleted, cognitiveLoad
- Deep Work = sessions ≥ 25 minutes uninterrupted

### ProgressRings
- 3 animated SVG rings: Deep Work Score / Tasks Today / Habits Today
- Habits ring shows 0/0 placeholder until HabitTracker is built

### Page: `/today/focus`
Layout:
```
┌─────────────────────────────────────┐
│  CurrentTaskCard (full width)        │
├──────────────────┬──────────────────┤
│  FocusTimer      │  DeepWorkScore   │
│                  │  ProgressRings   │
└──────────────────┴──────────────────┘
```

---

## 3. HabitTracker Feature

**Location:** `src/features/habits/`

### Prisma Migration
New model:
```prisma
model Habit {
  id             String   @id @default(cuid())
  userId         String
  name           String
  icon           String   @default("✦")
  order          Int      @default(0)
  createdAt      DateTime @default(now())
  user           User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  completions    HabitCompletion[]
}

model HabitCompletion {
  id        String   @id @default(cuid())
  habitId   String
  date      DateTime @db.Date
  habit     Habit    @relation(fields: [habitId], references: [id], onDelete: Cascade)
  @@unique([habitId, date])
}
```

### Structure
```
src/features/habits/
├── components/
│   └── HabitTracker.tsx   ← list with toggle + streak
├── actions/
│   └── habits.actions.ts  ← createHabit, toggleHabit, deleteHabit
├── queries/
│   └── habits.queries.ts  ← getTodayHabits (with streak calculation)
├── schemas/
│   └── habits.schemas.ts
└── index.ts
```

### Streak Calculation
Streak = consecutive days with a completion record. Calculated in query, not stored (avoids stale data).

### Placement
Rendered in the Dashboard sidebar (same position as prototype).

---

## 4. GitHubActivity Component

**Location:** `src/features/github-activity/`  
**Data:** Mock data only (real GitHub API token = future phase)

### Structure
```
src/features/github-activity/
├── components/
│   └── GitHubActivity.tsx
├── lib/
│   └── mock-github-data.ts
└── index.ts
```

### Mock Events Shape
```ts
type GitHubEvent = {
  id: string;
  type: 'PushEvent' | 'PullRequestEvent' | 'IssuesEvent' | 'CreateEvent';
  repo: string;
  message: string;
  createdAt: string;
}
```

### Placement
Dashboard sidebar, below HabitTracker.

---

## 5. NewsFeedWidget Component

**Location:** `src/features/news-feed/`  
**Data:** Mock articles only (real RSS parsing = future phase)

### Structure
```
src/features/news-feed/
├── components/
│   └── NewsFeedWidget.tsx
├── lib/
│   └── mock-articles.ts
└── index.ts
```

### Placement
Dashboard main column, below FocusTimer row.

---

## 6. CommandPalette

**Location:** `src/features/command-palette/`

### Behavior
- Trigger: `Ctrl+K` globally
- Built with shadcn `cmdk` (already installed as dependency)
- Groups: Navigation, Actions

### Commands
**Navigation:**
- Go to Today's Plan → `/today`
- Go to Projects → `/projects`
- Go to Focus → `/today/focus`

**Actions:**
- Start Focus Timer → navigate to `/today/focus` and trigger start
- New Task (opens QuickCapture dialog)

### Structure
```
src/features/command-palette/
├── components/
│   └── CommandPalette.tsx   ← "use client", keyboard listener
└── index.ts
```

### Integration
Rendered in `src/app/(dashboard)/layout.tsx`.

---

## 7. Dashboard Page Updates

**File:** `src/app/(dashboard)/dashboard/page.tsx`

Update layout to include new widgets:
```
┌─────────────────────────────┬──────────────┐
│  CurrentTaskCard (2/3)      │              │
│  ProgressRings              │ HabitTracker │
│  FocusTimer | DeepWorkScore │              │
│  NewsFeedWidget             │ GitHubActivity│
└─────────────────────────────┴──────────────┘
```

---

## Decisions

| Decision | Choice | Reason |
|---|---|---|
| GitHub API | Mock only | Needs personal token, out of current phase scope |
| RSS Feed | Mock only | Needs parser library (not in curated stack) |
| Habit streak | Calculated in query | Avoids stale stored data |
| CommandPalette | cmdk (already installed) | No new library needed |
| HabitTracker placement | Dashboard sidebar | Matches prototype layout |

---

## What's NOT in scope

- Real GitHub OAuth/API integration
- Real RSS feed parsing  
- Habit analytics/history view
- CommandPalette fuzzy search across tasks/projects
