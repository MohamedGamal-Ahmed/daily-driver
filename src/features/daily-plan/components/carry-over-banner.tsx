"use client"

import { useTransition } from "react"
import { TODAY_STRINGS } from "@/shared/constants/strings"
import { handleCarryOverTask, dismissCarryOverTask } from "../actions/daily-plan.actions"

interface CarryOverCandidate {
  id: string
  taskId: string
  task: {
    title: string
    project: {
      name: string
    }
  }
}

interface CarryOverBannerProps {
  candidates: CarryOverCandidate[]
  todayPlanId: string
}

export function CarryOverBanner({ candidates, todayPlanId }: CarryOverBannerProps) {
  const [isPending, startTransition] = useTransition()

  if (!candidates || candidates.length === 0) return null

  const handleKeep = (yesterdayItemId: string) => {
    startTransition(async () => {
      await handleCarryOverTask({ yesterdayItemId, todayPlanId })
    })
  }

  const handleDrop = (yesterdayItemId: string) => {
    startTransition(async () => {
      await dismissCarryOverTask({ yesterdayItemId })
    })
  }

  return (
    <div className="mb-10 pl-4 border-l-2 border-app-accent animate-slide-up" style={{ animationDelay: '0.4s' }}>
      <p className="font-mono text-xs text-app-accent mb-4 cursor-default">
        {TODAY_STRINGS.carryOverBanner.taskContextText(candidates.length)}
      </p>
      
      <div className="space-y-4">
        {candidates.map(candidate => (
          <div key={candidate.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-3 bg-bg-secondary/30 px-4 rounded-sm border border-border-dim">
            <div className="flex-1 min-w-0">
              <p className="font-sans text-sm text-text-primary truncate">
                <span className="text-text-tertiary mr-2">{TODAY_STRINGS.carryOverBanner.prefix}</span>
                {candidate.task.title}
              </p>
              <p className="font-mono text-xs text-text-tertiary mt-1 truncate">
                {candidate.task.project.name}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => handleDrop(candidate.id)}
                disabled={isPending}
                className="px-3 py-1.5 font-mono text-[10px] tracking-wider text-text-tertiary hover:text-text-primary transition-colors disabled:opacity-50 uppercase"
              >
                {TODAY_STRINGS.carryOverBanner.dropText}
              </button>
              <button
                onClick={() => handleKeep(candidate.id)}
                disabled={isPending}
                className="px-3 py-1.5 font-mono text-[10px] tracking-wider bg-app-border text-text-primary hover:bg-app-accent transition-colors disabled:opacity-50 uppercase rounded-sm"
              >
                {TODAY_STRINGS.carryOverBanner.keepText}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
