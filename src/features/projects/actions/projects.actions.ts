"use server"

import { auth } from "@/shared/lib/auth"
import { db } from "@/shared/lib/db"
import { safeAction } from "@/shared/lib/safe-action"
import { revalidatePath } from "next/cache"
import { createProjectSchema, idSchema, updateProjectSchema } from "../schemas/project.schemas"
import { ProjectStatus } from "@prisma/client"

export const createProject = safeAction(createProjectSchema, async (data) => {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")

  const project = await db.project.create({
    data: {
      ...data,
      userId: session.user.id,
    },
  })

  revalidatePath("/projects")
  return project
})

export const updateProject = safeAction(updateProjectSchema, async (data) => {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")

  // Ensure ownership
  const existing = await db.project.findUnique({ where: { id: data.id } })
  if (existing?.userId !== session.user.id) throw new Error("Unauthorized")

  const project = await db.project.update({
    where: { id: data.id },
    data: {
      name: data.name,
      color: data.color,
      icon: data.icon,
      description: data.description,
    },
  })

  revalidatePath("/projects")
  revalidatePath(`/projects/${data.id}`)
  return project
})

export const archiveProject = safeAction(idSchema, async ({ id }) => {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")

  const existing = await db.project.findUnique({ where: { id } })
  if (existing?.userId !== session.user.id) throw new Error("Unauthorized")

  await db.project.update({
    where: { id },
    data: { status: ProjectStatus.ARCHIVED },
  })

  revalidatePath("/projects")
  revalidatePath(`/projects/${id}`)
  return { success: true }
})

export const deleteProject = safeAction(idSchema, async ({ id }) => {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")

  const existing = await db.project.findUnique({
    where: { id },
    include: { _count: { select: { tasks: true } } },
  })

  if (existing?.userId !== session.user.id) throw new Error("Unauthorized")
  
  if (existing._count.tasks > 0) {
    throw new Error("Cannot delete project with existing tasks. Archive it instead.")
  }

  await db.project.delete({ where: { id } })
  revalidatePath("/projects")
  return { success: true }
})
