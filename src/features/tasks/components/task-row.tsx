"use client"

import { useState } from "react"
import { updateTaskStatus, deleteTask } from "../actions/tasks.actions"
import { TaskStatus, Priority } from "@prisma/client"
import { Checkbox } from "@/shared/ui/checkbox"
import { Popover, PopoverContent, PopoverTrigger } from "@/shared/ui/popover"
import { EditTaskDialog } from "./edit-task-dialog"
import { COMMON_STRINGS, TASKS_STRINGS } from "@/shared/constants/strings"

interface TaskRowProps {
  task: {
    id: string
    title: string
    projectId: string
    description: string | null
    status: TaskStatus
    priority: Priority
    estimatedMinutes: number | null
  }
}

export function TaskRow({ task }: TaskRowProps) {
  const [openSettings, setOpenSettings] = useState(false)
  const [openEdit, setOpenEdit] = useState(false)
  const [isPending, setIsPending] = useState(false)

  async function handleCycleStatus() {
    setIsPending(true)
    let nextStatus: TaskStatus = TaskStatus.IN_PROGRESS
    if (task.status === TaskStatus.TODO) nextStatus = TaskStatus.IN_PROGRESS
    if (task.status === TaskStatus.IN_PROGRESS) nextStatus = TaskStatus.DONE
    if (task.status === TaskStatus.DONE) nextStatus = TaskStatus.TODO
    
    await updateTaskStatus({ id: task.id, status: nextStatus })
    setIsPending(false)
  }

  async function handleDelete() {
    setIsPending(true)
    await deleteTask({ id: task.id })
    setIsPending(false)
  }

  return (
    <div className="group flex items-center justify-between border-b border-app-border/50 py-3 px-4 last:border-b-0 hover:bg-bg-primary transition-colors">
      <div className="flex items-center gap-4 flex-1">
        <Checkbox 
          checked={task.status === TaskStatus.DONE} 
          onCheckedChange={handleCycleStatus}
          disabled={isPending}
          className="h-5 w-5 rounded-sm border-app-border data-[state=checked]:bg-app-accent data-[state=checked]:border-app-accent"
        />
        <div className="flex flex-col gap-0.5">
          <span className={`text-sm font-medium ${task.status === TaskStatus.DONE ? 'line-through text-text-tertiary' : 'text-text-primary'}`}>
            {task.title}
          </span>
          {task.status === TaskStatus.IN_PROGRESS && (
            <span className="text-[9px] font-mono uppercase tracking-widest text-app-accent">{TASKS_STRINGS.status.workingOnIt}</span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-6">
        {task.estimatedMinutes && (
          <span className="text-xs font-mono text-text-tertiary">{TASKS_STRINGS.estimatedMinutes(task.estimatedMinutes)}</span>
        )}
        <span className={`text-[10px] font-mono tracking-widest uppercase ${
          task.priority === 'HIGH' ? 'text-app-accent' : 
          task.priority === 'MEDIUM' ? 'text-text-secondary' : 'text-text-tertiary'
        }`}>
          {TASKS_STRINGS.priority[task.priority as keyof typeof TASKS_STRINGS.priority]}
        </span>
        
        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
          <Popover open={openSettings} onOpenChange={setOpenSettings}>
            <PopoverTrigger render={<button className="flex h-6 w-6 items-center justify-center text-text-tertiary hover:text-text-primary transition-colors">•••</button>} />
            <PopoverContent align="end" className="w-32 p-1">
              <button 
                onClick={() => { setOpenSettings(false); setOpenEdit(true); }}
                className="w-full text-left px-2 py-1.5 text-xs font-mono uppercase tracking-wider text-text-secondary hover:bg-app-border hover:text-text-primary rounded-xs transition-colors"
              >
                {COMMON_STRINGS.actions.edit}
              </button>
              <button 
                onClick={() => { setOpenSettings(false); handleDelete(); }}
                className="w-full text-left px-2 py-1.5 text-xs font-mono uppercase tracking-wider text-[#EF4444] hover:bg-[#EF4444]/10 rounded-xs transition-colors"
                disabled={isPending}
              >
                {COMMON_STRINGS.actions.delete}
              </button>
            </PopoverContent>
          </Popover>
        </div>
      </div>
      <EditTaskDialog open={openEdit} onOpenChange={setOpenEdit} task={task} />
    </div>
  )
}
