import { ProgressRings } from "@/features/focus-timer"
import type { DailyStats } from "@/features/focus-timer/queries/focus-session.queries"
import type { HabitsCompletion } from "../queries/dashboard.queries"
import { BarChart3 } from "lucide-react"

type TodaysProgressProps = {
  stats: DailyStats
  habits: HabitsCompletion
}

export function TodaysProgress({ stats, habits }: TodaysProgressProps) {
  return (
    <div className="dashboard-card">
      <h3 className="dashboard-card-title mb-4">
        <BarChart3 className="w-3.5 h-3.5 inline-block mr-1.5 opacity-60" />
        Today&apos;s Progress
      </h3>
      <ProgressRings
        deepWorkScore={stats.deepWorkScore}
        tasksToday={stats.tasksCompleted}
        habitsToday={habits}
      />
    </div>
  )
}