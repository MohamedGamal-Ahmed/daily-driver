"use client"

import { Check, Target } from "lucide-react"
import { format } from "date-fns"
import type { HabitWithStreak } from "@/features/habits/queries/habits.queries"
import { toggleHabit, createHabit } from "@/features/habits/actions/habits.actions"
import { useState, useTransition } from "react"
import { Dialog, DialogContent, DialogTrigger } from "@/shared/ui/dialog"
import { Label } from "@/shared/ui/label"

type DailyHabitsCardProps = {
  habits: HabitWithStreak[]
}

export function DailyHabitsCard({ habits }: DailyHabitsCardProps) {
  const completedToday = habits.filter((h) => h.completedToday).length
  
  const [isOpen, setIsOpen] = useState(false)
  const [name, setName] = useState("")
  const [icon, setIcon] = useState("✦")
  const [isPending, startTransition] = useTransition()

  const handleToggle = (habitId: string) => {
    startTransition(async () => {
      const today = format(new Date(), "yyyy-MM-dd")
      await toggleHabit({ habitId, date: today })
    })
  }

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return

    startTransition(async () => {
      await createHabit({ name, icon })
      setIsOpen(false)
      setName("")
      setIcon("✦")
    })
  }

  return (
    <div className="dashboard-card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="dashboard-card-title">
          <Target className="w-3.5 h-3.5 inline-block mr-1.5 opacity-60" />
          Daily Habits
        </h3>
        <span className="text-xs font-mono text-app-accent">
          {completedToday}/{habits.length}
        </span>
      </div>

      <div className="space-y-1 mt-3">
        {habits.length === 0 ? (
          <>
            {/* Mock habits to match screenshot for empty state */}
            {[
               { id: "h1", name: "Morning Code Review", icon: "☕", streak: 12, completedToday: true },
               { id: "h2", name: "Read Tech Article", icon: "📖", streak: 5, completedToday: false },
               { id: "h3", name: "Exercise", icon: "🏃", streak: 8, completedToday: true },
               { id: "h4", name: "Journal", icon: "📝", streak: 3, completedToday: false },
             ].map((habit) => (
              <button
              key={habit.id}
              className="w-full flex items-center justify-between py-2 px-3 rounded-sm hover:bg-bg-tertiary/50 transition-colors group text-left"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-4 h-4 rounded-sm border flex items-center justify-center transition-all ${
                    habit.completedToday
                      ? "bg-success border-success text-bg-primary"
                      : "border-app-border group-hover:border-text-secondary"
                  }`}
                >
                  {habit.completedToday && <Check className="w-2.5 h-2.5" />}
                </div>
                <span className={`text-[13px] transition-colors ${
                  habit.completedToday
                    ? "text-text-secondary line-through"
                    : "text-text-primary"
                }`}>
                  {habit.icon} {habit.name}
                </span>
              </div>
              <span className="text-[10px] font-mono text-ember">
                🔥 {habit.streak}
              </span>
            </button>
            ))}
          </>
        ) : (
          habits.map((habit) => (
            <button
              key={habit.id}
              onClick={() => handleToggle(habit.id)}
              className="w-full flex items-center justify-between py-2.5 px-3 rounded-sm hover:bg-bg-tertiary/50 transition-colors group text-left"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-5 h-5 rounded-sm border flex items-center justify-center transition-all ${
                    habit.completedToday
                      ? "bg-success border-success text-bg-primary"
                      : "border-app-border group-hover:border-text-secondary"
                  }`}
                >
                  {habit.completedToday && <Check className="w-3 h-3" />}
                </div>
                <span className={`text-sm transition-colors ${
                  habit.completedToday
                    ? "text-text-secondary line-through"
                    : "text-text-primary"
                }`}>
                  {habit.icon} {habit.name}
                </span>
              </div>
              {habit.streak > 0 && (
                <span className="text-[10px] font-mono text-app-accent">
                  🔥 {habit.streak}
                </span>
              )}
            </button>
          ))
        )}
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger render={<button className="mt-3 w-full py-2 text-[10px] font-mono uppercase tracking-wider text-text-tertiary hover:text-text-secondary border border-dashed border-app-border hover:border-text-tertiary rounded-sm transition-colors cursor-pointer" />}>
          + Add Habit
        </DialogTrigger>
        <DialogContent className="sm:max-w-[320px] bg-bg-secondary border-app-border">
          <form className="space-y-4" onSubmit={handleCreate}>
            <div>
              <Label className="text-[10px] font-mono uppercase tracking-wider text-text-secondary mb-1.5 block">
                Habit Name
              </Label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full h-9 rounded-sm border border-app-border bg-bg-primary px-3 text-sm text-text-primary focus-visible:outline-none focus:border-app-accent transition-colors"
                placeholder="e.g. Read Tech Article"
                autoFocus
              />
            </div>
            <div>
              <Label className="text-[10px] font-mono uppercase tracking-wider text-text-secondary mb-1.5 block">
                Icon (Emoji)
              </Label>
              <input
                value={icon}
                onChange={(e) => setIcon(e.target.value)}
                className="w-full h-9 rounded-sm border border-app-border bg-bg-primary px-3 text-sm text-text-primary focus-visible:outline-none focus:border-app-accent transition-colors"
                placeholder="✦"
              />
            </div>
            <button
              type="submit"
              disabled={isPending || !name.trim()}
              className="w-full py-2.5 bg-terminal-green text-bg-primary hover:brightness-110 text-[10px] font-mono uppercase tracking-wider rounded-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isPending ? "Saving..." : "Create Habit"}
            </button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}