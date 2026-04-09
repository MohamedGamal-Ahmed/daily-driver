import { auth } from "@/shared/lib/auth"
import { db } from "@/shared/lib/db"
import { startOfDay } from "date-fns"

export type DailyStats = {
  deepWorkScore: number
  totalFocusMinutes: number
  deepWorkMinutes: number
  tasksCompleted: number
  cognitiveLoad: number
  sessions: number
}

const DEEP_WORK_THRESHOLD_MINUTES = 25

export async function getDailyStats(): Promise<DailyStats> {
  const session = await auth()
  if (!session?.user?.id) {
    return {
      deepWorkScore: 0,
      totalFocusMinutes: 0,
      deepWorkMinutes: 0,
      tasksCompleted: 0,
      cognitiveLoad: 0,
      sessions: 0,
    }
  }

  const today = startOfDay(new Date())
  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)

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
    .filter((s) => s.durationSeconds >= DEEP_WORK_THRESHOLD_MINUTES * 60)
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

  return {
    deepWorkScore,
    totalFocusMinutes,
    deepWorkMinutes,
    tasksCompleted: tasksCompletedToday,
    cognitiveLoad,
    sessions: sessions.length,
  }
}

export async function getActiveSessions(): Promise<{
  id: string
  taskId: string
  startedAt: Date
  taskTitle: string
} | null> {
  const session = await auth()
  if (!session?.user?.id) return null

  const activeSession = await db.focusSession.findFirst({
    where: {
      userId: session.user.id,
      completed: false,
    },
    orderBy: {
      startedAt: "desc",
    },
    include: {
      task: true,
    },
  })

  if (!activeSession) return null

  return {
    id: activeSession.id,
    taskId: activeSession.taskId,
    startedAt: activeSession.startedAt,
    taskTitle: activeSession.task.title,
  }
}

export async function getInProgressTasks(): Promise<{ id: string; title: string; projectName: string }[]> {
  const session = await auth()
  if (!session?.user?.id) return []

  const tasks = await db.task.findMany({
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

  return tasks.map((t) => ({
    id: t.id,
    title: t.title,
    projectName: t.project.name,
  }))
}
