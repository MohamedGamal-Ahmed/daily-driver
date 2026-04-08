"use client"

import { useTransition } from "react"
import { removeTaskFromPlan } from "../actions/daily-plan.actions"
import { updateTaskStatus } from "@/features/tasks/actions/tasks.actions"
import { TODAY_STRINGS } from "@/shared/constants/strings"
import { TASKS_STRINGS } from "@/shared/constants/strings"
import { TaskStatus } from "@prisma/client"

interface PlanItemRowProps {
  item: {
    id: string
    order: number
    carriedOverToNextDay: boolean
    taskId: string
    task: {
      title: string
      priority: "LOW" | "MEDIUM" | "HIGH"
      status: "TODO" | "IN_PROGRESS" | "DONE"
      project: {
        name: string
      }
    }
  }
}

export function PlanItemRow({ item }: PlanItemRowProps) {
  const [isPending, startTransition] = useTransition()

  const handleRemove = () => {
    startTransition(async () => {
      await removeTaskFromPlan({ dailyPlanItemId: item.id })
    })
  }

  const handleToggleDone = () => {
    if (item.task.status === "DONE") return
    startTransition(async () => {
      await updateTaskStatus({ id: item.taskId, status: TaskStatus.DONE })
    })
  }

  const isDone = item.task.status === "DONE"

  let PriorityIcon = "○"
  let iconClass = "text-text-tertiary"
  if (item.task.priority === "HIGH") {
    PriorityIcon = "⚡"
    iconClass = "text-app-accent"
  } else if (item.task.priority === "MEDIUM") {
    PriorityIcon = "◐"
    iconClass = "text-text-secondary"
  }

  const creationContext = item.carriedOverToNextDay 
    ? TODAY_STRINGS.focus.carriedFromYesterday 
    : TODAY_STRINGS.focus.createdToday

  const orderString = String(item.order).padStart(2, '0') + "."

  return (
    <div className={`group flex items-start gap-4 py-3 relative ${isDone ? 'opacity-70' : ''}`}>
      <button
        onClick={handleToggleDone}
        disabled={isPending || isDone}
        aria-label={TASKS_STRINGS.markAsDoneAria}
        className={`
          shrink-0 w-[14px] h-[14px] mt-1 flex items-center justify-center
          border rounded-sm transition-colors
          ${isDone 
            ? 'bg-success border-success' 
            : 'border-app-border bg-transparent hover:border-text-secondary'
          }
          disabled:cursor-default
        `}
      >
        {isDone && (
          <span className="text-white text-[10px] font-bold leading-none">✓</span>
        )}
      </button>
      
      <div className="font-mono text-sm text-text-tertiary shrink-0 pt-0.5 select-none w-8">
        {orderString}
      </div>
      
      <div className="flex-1 min-w-0 pr-8">
        <p className={`font-sans text-lg flex items-center gap-2 ${isDone ? 'line-through opacity-60 text-text-secondary' : 'text-text-primary'}`}>
          <span className={`text-sm shrink-0 select-none ${iconClass}`}>{PriorityIcon}</span>
          <span className="truncate">{item.task.title}</span>
        </p>
        <p className="font-mono text-[10px] text-text-tertiary mt-1 uppercase tracking-wider pl-6 select-none truncate">
          {item.task.project.name} <span className="opacity-50">·</span> {creationContext}
        </p>
      </div>

      <button
        onClick={handleRemove}
        disabled={isPending}
        className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-text-tertiary opacity-0 group-hover:opacity-100 hover:text-red-400 transition-all disabled:opacity-0"
        title="Remove from plan"
      >
        <span className="font-mono text-lg leading-none">×</span>
      </button>
    </div>
  )
}
