import { z } from "zod"

export enum TaskStatus {
  TODO = "TODO",
  IN_PROGRESS = "IN_PROGRESS",
  DONE = "DONE",
}

export enum Priority {
  LOW = "LOW",
  MEDIUM = "MEDIUM",
  HIGH = "HIGH",
}

export const taskSchema = z.object({
  id: z.string().cuid(),
  title: z.string().min(1).max(200),
  description: z.string().max(2000).optional(),
  status: z.nativeEnum(TaskStatus),
  priority: z.nativeEnum(Priority),
  estimatedMinutes: z.number().int().positive().optional(),
  projectId: z.string().cuid(),
  userId: z.string().cuid(),
  createdAt: z.date(),
  updatedAt: z.date(),
  completedAt: z.date().optional(),
})

export type Task = z.infer<typeof taskSchema>

export const createTaskSchema = taskSchema.omit({
  id: true,
  userId: true,
  createdAt: true,
  updatedAt: true,
  completedAt: true,
})

export type CreateTaskInput = z.infer<typeof createTaskSchema>
