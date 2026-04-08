import { CreateTaskDialog } from "./create-task-dialog"
import { TASKS_STRINGS } from "@/shared/constants/strings"

export function EmptyTasksState({ projectId }: { projectId: string }) {
  return (
    <div className="flex w-full flex-col items-center justify-center py-20 px-4 text-center border-t border-app-border/50">
      <p className="font-mono text-xs uppercase tracking-widest text-text-tertiary mb-6">
        {TASKS_STRINGS.empty.title}
      </p>
      <CreateTaskDialog projectId={projectId} />
    </div>
  )
}
