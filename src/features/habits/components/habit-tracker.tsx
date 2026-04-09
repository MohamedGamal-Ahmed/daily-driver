"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { format } from "date-fns"
import { Check } from "lucide-react"
import { createHabit, toggleHabit } from "../actions/habits.actions"
import { createHabitSchema } from "../schemas/habits.schemas"
import type { HabitWithStreak } from "../queries/habits.queries"
import { Dialog, DialogContent, DialogTrigger } from "@/shared/ui/dialog"
import { Label } from "@/shared/ui/label"

type HabitTrackerProps = {
  habits: HabitWithStreak[]
}

export function HabitTracker({ habits }: HabitTrackerProps) {
  const [isOpen, setIsOpen] = useState(false)

  const form = useForm({
    resolver: zodResolver(createHabitSchema),
    defaultValues: { name: "", icon: "✦" },
  })

  const handleToggle = async (habitId: string) => {
    const today = format(new Date(), "yyyy-MM-dd")
    await toggleHabit({ habitId, date: today })
  }

  const handleCreate = async (data: { name: string; icon: string }) => {
    await createHabit(data)
    form.reset()
    setIsOpen(false)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-medium tracking-[0.1em] text-text-secondary uppercase">
          Habits
        </h3>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger render={
            <button className="h-6 px-2 text-xs text-text-secondary hover:text-text-primary transition-colors">
              + Add
            </button>
          } />
          <DialogContent className="sm:max-w-[325px]">
            <form onSubmit={form.handleSubmit(handleCreate)} className="space-y-4">
              <div>
                <Label htmlFor="habit-name" className="text-xs uppercase tracking-wider text-text-secondary font-mono mb-1.5 block">
                  Habit Name
                </Label>
                <input
                  id="habit-name"
                  {...form.register("name")}
                  className="flex h-10 w-full rounded-sm border border-app-border bg-bg-primary px-3 py-2 text-sm text-text-primary ring-offset-bg-primary placeholder:text-text-tertiary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-app-accent"
                  placeholder="e.g. Morning workout"
                />
              </div>
              <div>
                <Label htmlFor="habit-icon" className="text-xs uppercase tracking-wider text-text-secondary font-mono mb-1.5 block">
                  Icon
                </Label>
                <input
                  id="habit-icon"
                  {...form.register("icon")}
                  className="flex h-10 w-20 rounded-sm border border-app-border bg-bg-primary px-3 py-2 text-sm text-text-primary ring-offset-bg-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-app-accent"
                  placeholder="✦"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 font-mono text-xs uppercase tracking-wider text-bg-primary bg-text-primary hover:bg-app-accent hover:text-white transition-colors rounded-sm disabled:opacity-50"
              >
                Create Habit
              </button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-1">
        {habits.length === 0 ? (
          <p className="text-sm text-text-tertiary">No habits yet.</p>
        ) : (
          habits.map((habit) => (
            <div
              key={habit.id}
              className="group flex items-center justify-between py-1.5 px-2 rounded-sm hover:bg-bg-tertiary transition-colors"
            >
              <div className="flex items-center gap-2">
                <span className="text-sm">{habit.icon}</span>
                <span className="text-sm text-text-primary">{habit.name}</span>
                {habit.streak > 0 && (
                  <span className="text-xs text-text-tertiary font-mono">
                    {habit.streak}d
                  </span>
                )}
              </div>
              <button
                onClick={() => handleToggle(habit.id)}
                className={`w-5 h-5 rounded-sm border flex items-center justify-center transition-colors ${
                  habit.completedToday
                    ? "bg-success border-success text-bg-primary"
                    : "border-app-border hover:border-text-secondary"
                }`}
              >
                {habit.completedToday && <Check className="w-3 h-3" />}
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
