import { TODAY_STRINGS } from "@/shared/constants/strings"
import { format } from "date-fns"

interface DateHeaderProps {
  userName?: string | null
}

export function DateHeader({ userName }: DateHeaderProps) {
  const firstName = userName?.split(" ")[0] || "Guest"
  const formattedDate = format(new Date(), TODAY_STRINGS.headerFormat).toUpperCase()
  
  const hour = new Date().getHours()
  let greeting: string = TODAY_STRINGS.greeting.morning
  if (hour >= 12 && hour < 18) {
    greeting = TODAY_STRINGS.greeting.afternoon
  } else if (hour >= 18 || hour < 5) {
    greeting = TODAY_STRINGS.greeting.evening
  }

  return (
    <div className="flex flex-col mb-12">
      <h2 className="font-mono text-[11px] tracking-[0.25em] text-text-tertiary mb-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
        {formattedDate}
      </h2>
      <div className="flex flex-col space-y-1 animate-slide-up" style={{ animationDelay: '0.2s' }}>
        <p className="font-serif text-3xl font-light text-text-secondary">
          {greeting}
        </p>
        <h1
          className="font-display leading-[0.9] tracking-[-0.03em] text-text-primary"
          style={{
            fontSize: "clamp(3rem, 6vw, 5.5rem)",
            fontWeight: 300,
          }}
        >
          {firstName}.
        </h1>
      </div>
    </div>
  )
}
