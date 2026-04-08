/* eslint-disable @typescript-eslint/no-explicit-any */
import { db } from "@/shared/lib/db"
import { auth } from "@/shared/lib/auth"
import { startOfDay, subDays } from "date-fns"

export async function getOrCreateTodayPlan() {
  const session = await auth()
  if (!session?.user?.id) return null

  const userId = session.user.id
  const today = startOfDay(new Date())
  const yesterday = subDays(today, 1)

  // 1. Get or Create Today's plan
  let plan = await db.dailyPlan.findUnique({
    where: {
      userId_date: {
        userId,
        date: today
      }
    },
    include: {
      items: {
        orderBy: { order: 'asc' },
        include: {
          task: {
            include: {
              project: true
            }
          }
        }
      }
    }
  })

  if (!plan) {
    plan = await db.dailyPlan.create({
      data: {
        userId,
        date: today,
        maxTasks: 5,
      } as any,
      include: {
        items: {
          orderBy: { order: 'asc' },
          include: {
            task: {
              include: {
                project: true
              }
            }
          }
        }
      }
    })
  }

  // 2. Find yesterday's plan
  const yesterdayPlan = await db.dailyPlan.findUnique({
    where: {
      userId_date: {
        userId,
        date: yesterday
      }
    },
    include: {
      items: {
        include: {
          task: {
            include: {
              project: true
            }
          }
        }
      }
    }
  })

  // 3. Evaluate carry-over candidates
  if (yesterdayPlan) {
    const rawCandidates = yesterdayPlan.items.filter(item => 
      item.task.status !== 'DONE' && 
      !(item as any).carriedOverToNextDay && 
      !(item as any).dismissedFromCarryOver
    )

    const todayTaskIds = new Set(plan!.items.map((i: any) => i.taskId))
    const carryOverCandidates = rawCandidates.filter(c => !todayTaskIds.has(c.taskId))
    return { plan: plan!, carryOverCandidates }
  }

  return { plan: plan!, carryOverCandidates: [] as any[] }
}

export async function getWeeklyStats() {
  const session = await auth()
  if (!session?.user?.id) return { completed: 0, total: 0 }

  const userId = session.user.id
  const today = startOfDay(new Date())
  const weekStart = subDays(today, 6) // Last 7 days including today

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
          task: true
        }
      }
    }
  })

  let totalNum = 0
  let completedNum = 0

  plans.forEach(p => {
    p.items.forEach(item => {
      totalNum++
      if (item.task.status === "DONE" || item.task.completedAt) {
        completedNum++
      }
    })
  })

  return { completed: completedNum, total: totalNum }
}
