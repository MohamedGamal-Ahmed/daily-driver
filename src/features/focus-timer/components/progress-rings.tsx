"use client"

import { motion } from "framer-motion"

type ProgressRingsProps = {
  deepWorkScore: number
  tasksToday: number
  habitsToday: { completed: number; total: number }
}

function ProgressRing({
  progress,
  color,
  size = 80,
  strokeWidth = 6,
  label,
  value,
}: {
  progress: number
  color: string
  size?: number
  strokeWidth?: number
  label: string
  value: string
}) {
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference * (1 - Math.min(100, Math.max(0, progress)) / 100)

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          className="transform -rotate-90"
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="var(--app-border)"
            strokeWidth={strokeWidth}
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-mono text-2xl font-bold" style={{ color }}>{value}</span>
        </div>
      </div>
      <span className="text-[10px] font-mono uppercase tracking-wider text-text-tertiary">
        {label}
      </span>
    </div>
  )
}

export function ProgressRings({ deepWorkScore, tasksToday, habitsToday }: ProgressRingsProps) {
  const tasksProgress = Math.min(100, tasksToday * 20)
  const habitsProgress = habitsToday.total > 0
    ? (habitsToday.completed / habitsToday.total) * 100
    : 0

  return (
    <div className="flex justify-around py-2">
      <ProgressRing
        progress={deepWorkScore}
        color="var(--deep-work)"
        label="Deep Work"
        value={String(deepWorkScore)}
      />
      <ProgressRing
        progress={tasksProgress}
        color="var(--ember)"
        label="Tasks"
        value={String(tasksToday)}
      />
      <ProgressRing
        progress={habitsProgress}
        color="var(--success)"
        label="Habits"
        value={habitsToday.total > 0 ? String(habitsToday.completed) : "0"}
      />
    </div>
  )
}
