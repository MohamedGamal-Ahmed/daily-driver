"use client"

import { motion } from "framer-motion"
import { TODAY_STRINGS } from "@/shared/constants/strings"

interface WeekProgressProps {
  totalPicks: number
  completedPicks: number
}

export function WeekProgress({ totalPicks, completedPicks }: WeekProgressProps) {
  const percentage = totalPicks > 0 ? (completedPicks / totalPicks) * 100 : 0

  return (
    <div className="space-y-4">
      <p className="font-mono text-[10px] tracking-[0.2em] text-text-tertiary uppercase">
        {TODAY_STRINGS.reflection.thisWeek}
      </p>
      
      {totalPicks > 0 ? (
        <div className="space-y-2">
          <div className="relative w-full h-1 bg-app-border overflow-hidden">
            <motion.div
              className="absolute left-0 top-0 h-full bg-app-accent"
              initial={{ width: 0 }}
              animate={{ width: `${percentage}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </div>
          <p className="font-mono text-[10px] text-text-secondary">
            {TODAY_STRINGS.reflection.weekProgress(completedPicks, totalPicks)}
          </p>
        </div>
      ) : (
        <p className="font-mono text-[10px] text-text-tertiary">
          {TODAY_STRINGS.reflection.weekEmpty}
        </p>
      )}
    </div>
  )
}
