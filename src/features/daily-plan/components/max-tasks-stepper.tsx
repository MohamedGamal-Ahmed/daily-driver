"use client"

import { useTransition } from "react"
import { updateMaxTasks } from "../actions/daily-plan.actions"

interface MaxTasksStepperProps {
  dailyPlanId: string
  currentMax: number
  itemCount: number
}

export function MaxTasksStepper({ dailyPlanId, currentMax, itemCount }: MaxTasksStepperProps) {
  const [isPending, startTransition] = useTransition()

  const handleDecrease = () => {
    if (currentMax <= 1 || currentMax <= itemCount || isPending) return
    startTransition(async () => {
      await updateMaxTasks({ dailyPlanId, maxTasks: currentMax - 1 })
    })
  }

  const handleIncrease = () => {
    if (currentMax >= 5 || isPending) return
    startTransition(async () => {
      await updateMaxTasks({ dailyPlanId, maxTasks: currentMax + 1 })
    })
  }

  return (
    <div className="flex items-center gap-3 font-mono text-[10px] text-text-tertiary">
      <button
        onClick={handleDecrease}
        disabled={currentMax <= 1 || currentMax <= itemCount || isPending}
        className="hover:text-text-primary transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        title={currentMax <= itemCount ? "Remove some tasks first" : ""}
      >
        [-]
      </button>
      <span className="text-text-primary min-w-[8px] text-center">{currentMax}</span>
      <button
        onClick={handleIncrease}
        disabled={currentMax >= 5 || isPending}
        className="hover:text-text-primary transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
      >
        [+]
      </button>
    </div>
  )
}
