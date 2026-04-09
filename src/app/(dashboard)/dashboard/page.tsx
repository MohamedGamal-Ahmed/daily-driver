import { auth } from "@/shared/lib/auth"
import { redirect } from "next/navigation"
import {
  GreetingHeader,
  CurrentlyWorkingOn,
  TodaysProgress,
  FocusSessionCard,
  DeepWorkScoreCard,
  DailyHabitsCard,
  GitHubActivityCard,
  TechFeedSection,
  getDashboardData,
} from "@/features/dashboard"
import { getTodayHabits } from "@/features/habits"
import { getDailyStats, getInProgressTasks } from "@/features/focus-timer"

export default async function DashboardPage() {
  const session = await auth()
  if (!session?.user) redirect("/")

  const userName = session?.user?.name || null

  const [dashboardData, inProgressTasks, habits, stats] = await Promise.all([
    getDashboardData(),
    getInProgressTasks(),
    getTodayHabits(),
    getDailyStats(),
  ])

  return (
    <div className="min-h-screen px-8 py-10">
      <div className="max-w-[1400px] mx-auto space-y-8">
        {/* Greeting */}
        <GreetingHeader userName={userName} />

        {/* Main 2-column grid: left 60% / right 40% */}
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-6">
          {/* ─── Left Column ─────────────────────────────────── */}
          <div className="space-y-6">
            {/* Currently Working On */}
            <CurrentlyWorkingOn task={dashboardData.inProgressTask} />

            {/* Today's Progress — 3 rings */}
            <TodaysProgress stats={stats} habits={dashboardData.habits} />

            {/* Focus Session + Deep Work Score side by side */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <FocusSessionCard tasks={inProgressTasks} />
              <DeepWorkScoreCard stats={stats} />
            </div>
          </div>

          {/* ─── Right Column ────────────────────────────────── */}
          <div className="space-y-6">
            <DailyHabitsCard habits={habits} />
            <GitHubActivityCard />
          </div>
        </div>

        {/* Tech Feed — full width bottom */}
        <TechFeedSection />
      </div>
    </div>
  )
}