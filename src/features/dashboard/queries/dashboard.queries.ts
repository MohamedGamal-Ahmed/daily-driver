import { auth } from "@/shared/lib/auth"
import { db } from "@/shared/lib/db"
import { startOfDay } from "date-fns"

export type InProgressTask = {
  id: string
  title: string
  projectName: string
  tags?: string[]
  lastContext?: string | null
}

export type DailyStats = {
  deepWorkScore: number
  totalFocusMinutes: number
  deepWorkMinutes: number
  tasksCompleted: number
  cognitiveLoad: number
  sessions: number
}

export type HabitsCompletion = {
  completed: number
  total: number
}

export async function getDashboardData() {
  const session = await auth()
  if (!session?.user?.id) {
    return {
      inProgressTask: null as InProgressTask | null,
      stats: {
        deepWorkScore: 0,
        totalFocusMinutes: 0,
        deepWorkMinutes: 0,
        tasksCompleted: 0,
        cognitiveLoad: 0,
        sessions: 0,
      },
      habits: { completed: 0, total: 0 } as HabitsCompletion,
    }
  }

  const today = startOfDay(new Date())
  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)

  const inProgressTask = await db.task.findFirst({
    where: {
      userId: session.user.id,
      status: "IN_PROGRESS",
    },
    include: {
      project: true,
    },
    orderBy: {
      updatedAt: "desc",
    },
  })

  const sessions = await db.focusSession.findMany({
    where: {
      userId: session.user.id,
      completed: true,
      startedAt: {
        gte: today,
        lt: tomorrow,
      },
    },
  })

  const totalSeconds = sessions.reduce((sum, s) => sum + s.durationSeconds, 0)
  const totalFocusMinutes = Math.floor(totalSeconds / 60)

  const deepWorkMinutes = sessions
    .filter((s) => s.durationSeconds >= 25 * 60)
    .reduce((sum, s) => sum + Math.floor(s.durationSeconds / 60), 0)

  const deepWorkScore = Math.min(100, Math.floor((deepWorkMinutes / 120) * 100))

  const tasksCompletedToday = await db.task.count({
    where: {
      userId: session.user.id,
      status: "DONE",
      completedAt: {
        gte: today,
        lt: tomorrow,
      },
    },
  })

  const cognitiveLoad = Math.min(10, Math.floor(deepWorkScore / 10) + tasksCompletedToday)

  const totalHabits = await db.habit.count({
    where: { userId: session.user.id },
  })

  const completedHabits = await db.habitCompletion.count({
    where: {
      date: today,
      habit: { userId: session.user.id },
    },
  })

  return {
    inProgressTask: inProgressTask
      ? {
          id: inProgressTask.id,
          title: inProgressTask.title,
          projectName: inProgressTask.project.name,
          tags: [inProgressTask.priority],
          lastContext: inProgressTask.description || null,
        }
      : null,
    stats: {
      deepWorkScore,
      totalFocusMinutes,
      deepWorkMinutes,
      tasksCompleted: tasksCompletedToday,
      cognitiveLoad,
      sessions: sessions.length,
    },
    habits: {
      completed: completedHabits,
      total: totalHabits,
    },
  }
}