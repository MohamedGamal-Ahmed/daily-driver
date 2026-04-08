# Daily-Driver

> A personal productivity app for developers who feel overwhelmed by too many projects and don't know where to start each day.

## 💡 The Problem It Solves
If you have multiple parallel projects (work, side projects, learning, content creation), traditional dashboards show too much information and cause analysis paralysis. 

**Daily-Driver** answers ONE question every morning: *"What should I work on right now?"* 
It is NOT a generic task manager — it's a focus enforcer.

## 🛡️ Core Philosophy
- **Minimalism over features:** If a feature doesn't help you start working, it doesn't belong.
- **Three modes only:** Morning (plan), Focus (execute), Evening (review).
- **Decisive:** The app forces decisions, it doesn't offer endless options.
- **Single Player:** Built for daily use by ONE person — no multi-tenancy bloat.
- **Quality over speed:** Built to last, not to ship fast.

## 🛠️ Tech Stack
This project uses a curated, modern stack to ensure performance, type safety, and maintainability:
- **Framework:** [Next.js (15.5.14)](https://nextjs.org/) + React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Database & ORM:** PostgreSQL 16 + Prisma
- **Auth:** NextAuth v5 (Beta)
- **State Management:** Zustand
- **Validation:** Zod + React Hook Form
- **Animation:** Framer Motion

## 🏗️ Architecture: Feature-Sliced Design
We follow a strict structural pattern to keep code modular and decoupled:

```text
src/
├── app/       # Next.js App Router (Routes only, NO business logic)
├── features/  # Self-contained modules (e.g. auth, projects, tasks) 
├── shared/    # Cross-feature utilities (UI components, hooks, db, libs)
└── entities/  # Domain entities and generalized schemas
```

**Architectural Rules:**
1. No business logic in `/src/app` routes.
2. Features **NEVER** import from other features directly.
3. Every server action validates inputs using Zod.

## 🎨 Design System: "Editorial Terminal"
**Aesthetic:** The Economist magazine meets developer terminal. Dark, warm, editorial.
- **Colors:** Deep volcanic `--bg-primary` base with `#ff5722` (orange) accent.
- **Typography:** `Fraunces` (Display), `Inter Tight` (UI/Body), `JetBrains Mono` (Data).
- **Texture:** Native CSS/SVG applied film grain overlay.

---

## 🚀 Getting Started Locally

### Prerequisites
- Node.js (v22+)
- Local instance of PostgreSQL 16
- Google Cloud Console OAuth keys (for sign-in)

### Installation
1. **Clone the repo**
   ```bash
   git clone <repository-url>
   cd daily-driver
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Copy the example `.env` file and fill in your credentials.
   ```bash
   cp .env.example .env
   ```
   *Make sure your database connection string aligns with your local PostgreSQL 16 instance. Generating `AUTH_SECRET` can be done using `npx auth secret`.*

4. **Initialize Database**
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   ```

5. **Run the Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view the app.

---

*This project is actively maintained as a solo development endeavor by [Mohamed Gamal].*
