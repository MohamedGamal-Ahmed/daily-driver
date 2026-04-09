import { getActiveSessions, getDailyStats, getInProgressTasks } from "@/features/focus-timer"
import { getHabitsCompletionRate } from "@/features/habits"
import { FocusTimer, DeepWorkScore, ProgressRings, CurrentTaskCard } from "@/features/focus-timer"

export default async function FocusPage() {
  const [activeSession, stats, tasks, habitsRate] = await Promise.all([
    getActiveSessions(),
    getDailyStats(),
    getInProgressTasks(),
    getHabitsCompletionRate(),
  ])

  const currentTask = tasks[0] || null

  return (
    <div className="p-8 space-y-8 max-w-4xl">
      <div>
        <h1 className="font-display text-2xl text-text-primary">
          Focus
        </h1>
        <p className="text-xs font-mono text-text-tertiary uppercase tracking-wider mt-1">
          Deep work starts here
        </p>
      </div>

      <CurrentTaskCard task={currentTask} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="rounded-sm border border-app-border bg-bg-secondary p-6">
          <FocusTimer
            sessionId={activeSession?.id}
            activeTask={activeSession ? { id: activeSession.taskId, title: activeSession.taskTitle } : null}
            tasks={tasks}
          />
        </div>

        <div className="space-y-6">
          <div className="rounded-sm border border-app-border bg-bg-secondary p-6">
            <DeepWorkScore stats={stats} />
          </div>

          <div className="rounded-sm border border-app-border bg-bg-secondary p-6">
            <ProgressRings
              deepWorkScore={stats.deepWorkScore}
              tasksToday={stats.tasksCompleted}
              habitsToday={habitsRate}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
