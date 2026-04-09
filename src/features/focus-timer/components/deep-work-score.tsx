import type { DailyStats } from "../queries/focus-session.queries"

type DeepWorkScoreProps = {
  stats: DailyStats
}

export function DeepWorkScore({ stats }: DeepWorkScoreProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-xs font-medium tracking-[0.1em] text-text-secondary uppercase">
        Deep Work
      </h3>

      <div className="space-y-3">
        <div className="flex items-baseline gap-2">
          <span className="font-mono text-4xl font-bold text-text-primary">
            {stats.deepWorkScore}
          </span>
          <span className="text-xs font-mono text-text-tertiary uppercase">Score</span>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-text-secondary">Focus Time</span>
            <span className="font-mono text-text-primary">{stats.totalFocusMinutes}m</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-text-secondary">Deep Work</span>
            <span className="font-mono text-deep-work">{stats.deepWorkMinutes}m</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-text-secondary">Tasks Done</span>
            <span className="font-mono text-success">{stats.tasksCompleted}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-text-secondary">Sessions</span>
            <span className="font-mono text-text-primary">{stats.sessions}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
