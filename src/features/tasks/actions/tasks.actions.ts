"use server"

import { auth } from "@/shared/lib/auth"
import { db } from "@/shared/lib/db"
import { safeAction } from "@/shared/lib/safe-action"
import { revalidatePath } from "next/cache"
import { createTaskSchema, idSchema, updateTaskSchema, updateTaskStatusSchema } from "../schemas/task.schemas"
import { TaskStatus } from "@prisma/client"

export const createTask = safeAction(createTaskSchema, async (data) => {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")

  // Ensure user owns project
  const project = await db.project.findUnique({ where: { id: data.projectId } })
  if (project?.userId !== session.user.id) throw new Error("Unauthorized")

  const task = await db.task.create({
    data: {
      title: data.title,
      description: data.description,
      priority: data.priority,
      estimatedMinutes: data.estimatedMinutes,
      projectId: data.projectId,
      userId: session.user.id,
      status: TaskStatus.TODO,
    },
  })

  revalidatePath(`/projects/${data.projectId}`)
  return task
})

export const updateTaskStatus = safeAction(updateTaskStatusSchema, async ({ id, status }) => {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")

  const existing = await db.task.findUnique({ where: { id } })
  if (existing?.userId !== session.user.id) throw new Error("Unauthorized")

  const isDone = status === TaskStatus.DONE
  const completedAt = isDone ? new Date() : null

  const task = await db.task.update({
    where: { id },
    data: { status, completedAt },
  })

  revalidatePath(`/projects/${existing.projectId}`)
  return task
})

export const updateTask = safeAction(updateTaskSchema, async (data) => {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")

  const existing = await db.task.findUnique({ where: { id: data.id } })
  if (existing?.userId !== session.user.id) throw new Error("Unauthorized")

  const isDone = data.status === TaskStatus.DONE
  const completedAt = isDone ? (existing.completedAt || new Date()) : null

  const task = await db.task.update({
    where: { id: data.id },
    data: {
      title: data.title,
      description: data.description,
      priority: data.priority,
      estimatedMinutes: data.estimatedMinutes,
      status: data.status,
      completedAt,
    },
  })

  revalidatePath(`/projects/${existing.projectId}`)
  return task
})

export const deleteTask = safeAction(idSchema, async ({ id }) => {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")

  const existing = await db.task.findUnique({ where: { id } })
  if (existing?.userId !== session.user.id) throw new Error("Unauthorized")

  await db.task.delete({ where: { id } })
  revalidatePath(`/projects/${existing.projectId}`)
  return { success: true }
})
