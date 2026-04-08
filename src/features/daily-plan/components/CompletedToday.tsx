import { auth } from "@/shared/lib/auth"
import { getCompletedToday } from "../queries/reflection.queries"
import { TODAY_STRINGS } from "@/shared/constants/strings"

export async function CompletedToday() {
  const session = await auth()
  if (!session?.user?.id) return null

  const tasks = await getCompletedToday(session.user.id)

  const displayedTasks = tasks.slice(0, 5)
  const remainingCount = tasks.length - 5

  return (
    <div className="space-y-4">
      <p className="font-mono text-[10px] tracking-[0.2em] text-text-tertiary uppercase">
        {TODAY_STRINGS.reflection.completedToday}
      </p>
      
      {tasks.length > 0 ? (
        <div className="space-y-3">
          {displayedTasks.map(task => (
            <div key={task.id} className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-success">✓</span>
                <p className="text-sm text-text-primary line-through opacity-60">
                  {task.title}
                </p>
              </div>
              <p className="font-mono text-[10px] text-text-tertiary pl-4">
                {task.projectName}
              </p>
            </div>
          ))}
          {remainingCount > 0 && (
            <p className="font-mono text-[10px] text-text-tertiary pl-4">
              {TODAY_STRINGS.reflection.andMore(remainingCount)}
            </p>
          )}
        </div>
      ) : (
        <p className="font-mono text-xs text-text-tertiary">
          {TODAY_STRINGS.reflection.nothingCompleted}
        </p>
      )}
    </div>
  )
}
