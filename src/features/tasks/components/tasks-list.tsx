import { getTasksByProject } from "../queries/tasks.queries"
import { TaskRow } from "./task-row"
import { EmptyTasksState } from "./empty-tasks-state"
import { TASKS_STRINGS } from "@/shared/constants/strings"
import { TaskStatus } from "@prisma/client"

export async function TasksList({ projectId }: { projectId: string }) {
  const tasks = await getTasksByProject(projectId)

  if (tasks.length === 0) {
    return <EmptyTasksState projectId={projectId} />
  }

  const todoTasks = tasks.filter(t => t.status === TaskStatus.TODO)
  const inProgressTasks = tasks.filter(t => t.status === TaskStatus.IN_PROGRESS)
  const doneTasks = tasks.filter(t => t.status === TaskStatus.DONE)

  return (
    <div className="space-y-12">
      {inProgressTasks.length > 0 && (
        <section>
          <h2 className="font-mono text-xs tracking-widest uppercase text-text-tertiary mb-4">{TASKS_STRINGS.groups.IN_PROGRESS}</h2>
          <div className="flex flex-col border border-app-border rounded-sm bg-bg-secondary">
            {inProgressTasks.map(task => <TaskRow key={task.id} task={task} />)}
          </div>
        </section>
      )}

      {todoTasks.length > 0 && (
        <section>
          <h2 className="font-mono text-xs tracking-widest uppercase text-text-tertiary mb-4">{TASKS_STRINGS.groups.TODO}</h2>
          <div className="flex flex-col border border-app-border rounded-sm bg-bg-secondary">
            {todoTasks.map(task => <TaskRow key={task.id} task={task} />)}
          </div>
        </section>
      )}

      {doneTasks.length > 0 && (
        <section>
          <h2 className="font-mono text-xs tracking-widest uppercase text-text-tertiary mb-4">{TASKS_STRINGS.groups.DONE}</h2>
          <div className="flex flex-col border border-app-border rounded-sm bg-bg-secondary opacity-60">
            {doneTasks.map(task => <TaskRow key={task.id} task={task} />)}
          </div>
        </section>
      )}
    </div>
  )
}
