"use client"

import { useMemo } from "react"
import { format } from "date-fns"
import { DASHBOARD_STRINGS } from "@/shared/constants/strings"

type GreetingHeaderProps = {
  userName: string | null
}

function getTimeOfDay(): "morning" | "afternoon" | "evening" {
  const hour = new Date().getHours()
  if (hour < 12) return "morning"
  if (hour < 17) return "afternoon"
  return "evening"
}

export function GreetingHeader({ userName }: GreetingHeaderProps) {
  const timeOfDay = useMemo(() => getTimeOfDay(), [])
  const formattedDate = useMemo(() => format(new Date(), "EEEE, MMMM d"), [])

  const greeting = DASHBOARD_STRINGS.greeting[timeOfDay]
  const name = userName || DASHBOARD_STRINGS.guest

  // Convert "GOOD MORNING" to "Good morning"
  const sentenceGreeting = greeting.charAt(0) + greeting.slice(1).toLowerCase()

  return (
    <div className="space-y-2 pb-2">
      <h1 className="font-heading text-3xl font-medium tracking-tight text-text-primary">
        {sentenceGreeting}, {name.split(" ")[0]}
      </h1>
      <p className="text-sm text-text-secondary">
        {DASHBOARD_STRINGS.subtitle}
      </p>
      <p className="text-[10px] font-mono text-text-tertiary uppercase tracking-[0.15em]">
        {formattedDate}
      </p>
    </div>
  )
}