import Link from "next/link"
import { TODAY_STRINGS } from "@/shared/constants/strings"

export function WeeklyStats({ completed, total }: { completed: number, total: number }) {
  if (total === 0) return null

  return (
    <div className="mt-8 text-center animate-fade-in" style={{ animationDelay: '0.5s' }}>
      <p className="font-mono text-xs text-text-tertiary">
        {TODAY_STRINGS.weeklyStats(completed, total)}
      </p>
    </div>
  )
}

export function EmptyPlanState() {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center animate-fade-in">
      <p className="font-sans text-text-secondary mb-4">
        {TODAY_STRINGS.emptyState.text}
      </p>
      <Link 
        href="/projects"
        className="font-mono text-xs tracking-wider text-app-accent hover:text-white transition-colors uppercase border-b border-app-accent/30 hover:border-app-accent pb-0.5"
      >
        {TODAY_STRINGS.emptyState.linkText}
      </Link>
    </div>
  )
}
