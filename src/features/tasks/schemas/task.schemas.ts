import { z } from "zod"
import { Priority, TaskStatus } from "@prisma/client"
import { VALIDATION_STRINGS } from "@/shared/constants/strings"

export const createTaskSchema = z.object({
  title: z.string().min(1, VALIDATION_STRINGS.minLength(1)).max(200, VALIDATION_STRINGS.maxLength(200)),
  projectId: z.string(),
  description: z.string().optional().or(z.literal("")),
  priority: z.nativeEnum(Priority),
  estimatedMinutes: z.number().int().min(1).optional(),
})

export const updateTaskSchema = createTaskSchema.extend({
  id: z.string(),
  status: z.nativeEnum(TaskStatus),
})

export const updateTaskStatusSchema = z.object({
  id: z.string(),
  status: z.nativeEnum(TaskStatus),
})

export const idSchema = z.object({
  id: z.string(),
})
