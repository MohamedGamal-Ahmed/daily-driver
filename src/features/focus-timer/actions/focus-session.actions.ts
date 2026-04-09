"use server"

import { auth } from "@/shared/lib/auth"
import { db } from "@/shared/lib/db"
import { safeAction } from "@/shared/lib/safe-action"
import { revalidatePath } from "next/cache"
import { endSessionSchema, startSessionSchema } from "../schemas/focus-session.schemas"

export const startSession = safeAction(startSessionSchema, async (data) => {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")

  const task = await db.task.findUnique({ where: { id: data.taskId } })
  if (task?.userId !== session.user.id) throw new Error("Unauthorized")

  const focusSession = await db.focusSession.create({
    data: {
      taskId: data.taskId,
      userId: session.user.id,
      startedAt: new Date(),
      durationSeconds: 0,
    },
  })

  revalidatePath("/today")
  revalidatePath("/today/focus")
  return focusSession
})

export const endSession = safeAction(endSessionSchema, async (data) => {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")

  const focusSession = await db.focusSession.findUnique({
    where: { id: data.sessionId },
  })

  if (focusSession?.userId !== session.user.id) throw new Error("Unauthorized")

  const now = new Date()
  const durationSeconds = Math.floor(
    (now.getTime() - focusSession.startedAt.getTime()) / 1000
  )

  const updated = await db.focusSession.update({
    where: { id: data.sessionId },
    data: {
      endedAt: now,
      durationSeconds,
      completed: true,
    },
  })

  revalidatePath("/today")
  revalidatePath("/today/focus")
  return updated
})

export const pauseSession = safeAction(endSessionSchema, async (data) => {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")

  const focusSession = await db.focusSession.findUnique({
    where: { id: data.sessionId },
  })

  if (focusSession?.userId !== session.user.id) throw new Error("Unauthorized")

  const now = new Date()
  const currentDuration = focusSession.durationSeconds
  const elapsedSeconds = Math.floor(
    (now.getTime() - focusSession.startedAt.getTime()) / 1000
  )

  const updated = await db.focusSession.update({
    where: { id: data.sessionId },
    data: {
      endedAt: now,
      durationSeconds: currentDuration + elapsedSeconds,
      completed: false,
    },
  })

  revalidatePath("/today")
  revalidatePath("/today/focus")
  return updated
})
