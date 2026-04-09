"use client"

import { useMemo } from "react"
import { format } from "date-fns"

const QUOTES = [
  "The best way to predict the future is to create it. — Peter Drucker",
  "First, solve the problem. Then, write the code. — John Johnson",
  "Simplicity is the soul of efficiency. — Austin Freeman",
  "Any fool can write code that a computer can understand. Good programmers write code that humans can understand. — Martin Fowler",
  "The most disastrous thing that you can ever learn is your first programming language. — Alan Kay",
  "Sometimes it pays to stay in bed on Monday, rather than spending the rest of the week debugging Monday's code. — Dan Salomon",
  "Programming isn't about what you know; it's about what you can figure out. — Chris Pine",
  "The only way to do great work is to love what you do. — Steve Jobs",
  "Code is like humor. When you have to explain it, it's bad. — Cory House",
  "Walk before you run. — Sports motto",
  "A day without code is a day without progress.",
  "Focus on the fundamentals, and everything else will follow.",
  "Small steps, every day. That's how empires are built.",
  "The secret of getting ahead is getting started. — Mark Twain",
  "Discipline is choosing what you want most over what you want now.",
]

function getDailyQuoteIndex(): number {
  const today = format(new Date(), "yyyy-MM-dd")
  const hash = today.split("").reduce((a, b) => a + b.charCodeAt(0), 0)
  return hash % QUOTES.length
}

export function QuoteBanner() {
  const quote = useMemo(() => QUOTES[getDailyQuoteIndex()], [])

  return (
    <div className="w-full bg-bg-secondary/50 border-b border-app-border px-6 py-2">
      <p className="text-[10px] font-mono text-text-tertiary text-center tracking-tight">
        {quote}
      </p>
    </div>
  )
}