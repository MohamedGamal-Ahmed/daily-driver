import { auth } from "@/shared/lib/auth"
import { getInProgressTask } from "../queries/reflection.queries"
import { TODAY_STRINGS } from "@/shared/constants/strings"

const PRIORITY_ICONS = {
  HIGH: "⚡",
  MEDIUM: "◐",
  LOW: "○"
} as const

export async function InProgressTask() {
  const session = await auth()
  if (!session?.user?.id) return null

  const task = await getInProgressTask(session.user.id)

  return (
    <div className="space-y-4">
      <p className="font-mono text-[10px] tracking-[0.2em] text-text-tertiary uppercase">
        {TODAY_STRINGS.reflection.inProgress}
      </p>
      
      {task ? (
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-sm">{PRIORITY_ICONS[task.priority as keyof typeof PRIORITY_ICONS]}</span>
            <p className="font-display text-lg font-medium text-text-primary">
              {task.title}
            </p>
          </div>
          <p className="font-mono text-[10px] text-text-tertiary">
            {task.projectName} · {TODAY_STRINGS.reflection.minutesToday(task.minutesToday)}
          </p>
        </div>
      ) : (
        <p className="font-mono text-xs text-text-tertiary">
          {TODAY_STRINGS.reflection.noInProgress}
        </p>
      )}
    </div>
  )
}
