type CurrentTaskCardProps = {
  task?: { id: string; title: string; projectName: string } | null
}

export function CurrentTaskCard({ task }: CurrentTaskCardProps) {
  return (
    <div className="rounded-sm border border-app-border bg-bg-secondary p-4">
      <h3 className="text-xs font-medium tracking-[0.1em] text-text-secondary uppercase mb-2">
        Current Task
      </h3>
      {task ? (
        <div className="space-y-1">
          <p className="text-text-primary font-medium">{task.title}</p>
          <p className="text-xs text-text-tertiary">{task.projectName}</p>
        </div>
      ) : (
        <p className="text-text-tertiary text-sm">No task in progress</p>
      )}
    </div>
  )
}
