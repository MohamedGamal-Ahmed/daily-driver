import { auth } from "@/shared/lib/auth"
import { db } from "@/shared/lib/db"
import { startOfDay } from "date-fns"

export type HabitWithStreak = {
  id: string
  name: string
  icon: string
  order: number
  completedToday: boolean
  streak: number
}

export async function getTodayHabits(): Promise<HabitWithStreak[]> {
  const session = await auth()
  if (!session?.user?.id) return []

  const today = startOfDay(new Date())

  const habits = await db.habit.findMany({
    where: { userId: session.user.id },
    orderBy: { order: "asc" },
    include: {
      completions: {
        where: {
          date: { lte: today },
        },
        orderBy: { date: "desc" },
      },
    },
  })

  return habits.map((habit) => {
    const completedToday = habit.completions.some(
      (c) => c.date.getTime() === today.getTime()
    )

    let streak = 0
    const sortedCompletions = habit.completions.sort(
      (a, b) => b.date.getTime() - a.date.getTime()
    )

    let checkDateMs = today.getTime()
    for (const completion of sortedCompletions) {
      const compDateMs = new Date(completion.date).setHours(0, 0, 0, 0)

      if (compDateMs === checkDateMs) {
        streak++
        checkDateMs -= 24 * 60 * 60 * 1000
      } else if (compDateMs < checkDateMs) {
        break
      }
    }

    return {
      id: habit.id,
      name: habit.name,
      icon: habit.icon,
      order: habit.order,
      completedToday,
      streak,
    }
  })
}

export async function getHabitsCompletionRate(): Promise<{ completed: number; total: number }> {
  const session = await auth()
  if (!session?.user?.id) return { completed: 0, total: 0 }

  const today = startOfDay(new Date())

  const habits = await db.habit.count({
    where: { userId: session.user.id },
  })

  const completedToday = await db.habitCompletion.count({
    where: {
      date: today,
      habit: { userId: session.user.id },
    },
  })

  return { completed: completedToday, total: habits }
}
