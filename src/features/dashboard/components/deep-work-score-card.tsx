import type { DailyStats } from "@/features/focus-timer/queries/focus-session.queries"
import { Flame } from "lucide-react"

type DeepWorkScoreCardProps = {
  stats: DailyStats
}

export function DeepWorkScoreCard({ stats }: DeepWorkScoreCardProps) {
  const scoreColor = stats.deepWorkScore >= 70
    ? "text-terminal-green"
    : stats.deepWorkScore >= 40
      ? "text-ember"
      : "text-text-primary"

  const cognitiveLabel = stats.cognitiveLoad <= 3
    ? "Low Load"
    : stats.cognitiveLoad <= 6
      ? "Medium Load"
      : "High Load"

  return (
    <div className="dashboard-card relative overflow-hidden">
      <h3 className="dashboard-card-title mb-4">
        <Flame className="w-3.5 h-3.5 inline-block mr-1.5 opacity-60" />
        Deep Work Score
      </h3>

      {/* Score */}
      <div className="flex items-center justify-center py-4">
        <div className="text-center">
          <span className={`font-mono text-5xl font-bold ${scoreColor}`}>
            {stats.deepWorkScore}
          </span>
          <p className="text-[10px] font-mono text-text-tertiary uppercase tracking-wider mt-1">
            out of 100
          </p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full h-1.5 bg-app-border rounded-full mb-5 overflow-hidden">
        <div
          className="h-full bg-deep-work rounded-full transition-all duration-1000"
          style={{ width: `${stats.deepWorkScore}%` }}
        />
      </div>

      {/* Stats grid */}
      <div className="space-y-2.5">
        <div className="flex justify-between text-xs">
          <span className="text-text-secondary">Deep Work</span>
          <span className="font-mono text-deep-work">{stats.deepWorkMinutes}m / 120m</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-text-secondary">Cognitive Load</span>
          <span className="font-mono text-text-primary">{cognitiveLabel}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-text-secondary">Tasks Done</span>
          <span className="font-mono text-success">→ {stats.tasksCompleted}</span>
        </div>
      </div>
    </div>
  )
}