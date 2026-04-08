import { db } from "@/shared/lib/db"
import { startOfDay, endOfDay, startOfWeek, subDays } from "date-fns"

export async function getInProgressTask(userId: string) {
  const today = startOfDay(new Date())

  const task = await db.task.findFirst({
    where: {
      userId,
      status: "IN_PROGRESS"
    },
    include: {
      project: true,
      focusSessions: {
        where: {
          startedAt: {
            gte: today,
            lt: endOfDay(new Date())
          }
        },
        select: {
          durationSeconds: true
        }
      }
    },
    orderBy: {
      updatedAt: 'desc'
    }
  })

  if (!task) return null

  const totalSeconds = task.focusSessions.reduce((sum, fs) => sum + fs.durationSeconds, 0)
  const totalMinutes = Math.round(totalSeconds / 60)

  return {
    id: task.id,
    title: task.title,
    priority: task.priority,
    projectName: task.project.name,
    minutesToday: totalMinutes
  }
}

export async function getCompletedToday(userId: string) {
  const today = startOfDay(new Date())
  const todayEnd = endOfDay(new Date())

  const tasks = await db.task.findMany({
    where: {
      userId,
      status: "DONE",
      completedAt: {
        gte: today,
        lt: todayEnd
      }
    },
    include: {
      project: {
        select: {
          name: true
        }
      }
    },
    orderBy: {
      completedAt: 'desc'
    },
    take: 6
  })

  return tasks.map(t => ({
    id: t.id,
    title: t.title,
    priority: t.priority,
    completedAt: t.completedAt,
    projectName: t.project.name
  }))
}

export async function getWeekProgress(userId: string) {
  const today = startOfDay(new Date())
  const weekStart = startOfWeek(today, { weekStartsOn: 1 })

  const plans = await db.dailyPlan.findMany({
    where: {
      userId,
      date: {
        gte: weekStart,
        lte: today
      }
    },
    include: {
      items: {
        include: {
          task: {
            select: {
              status: true,
              completedAt: true
            }
          }
        }
      }
    }
  })

  let totalPicks = 0
  let completedPicks = 0

  plans.forEach(p => {
    p.items.forEach(item => {
      totalPicks++
      if (item.task.status === "DONE" || item.task.completedAt) {
        completedPicks++
      }
    })
  })

  return { totalPicks, completedPicks }
}

export async function getStreak(userId: string) {
  const today = startOfDay(new Date())
  let currentDate = today
  let streak = 0

  while (true) {
    const plan = await db.dailyPlan.findUnique({
      where: {
        userId_date: {
          userId,
          date: currentDate
        }
      },
      include: {
        items: true
      }
    })

    if (!plan || plan.items.length === 0) {
      if (currentDate.getTime() === today.getTime()) {
        currentDate = subDays(currentDate, 1)
        continue
      }
      break
    }

    streak++
    currentDate = subDays(currentDate, 1)
  }

  return streak
}
