import { z } from "zod"

export const startSessionSchema = z.object({
  taskId: z.string(),
})

export const endSessionSchema = z.object({
  sessionId: z.string(),
  statusNote: z.string().optional(),
})

export const updateSessionSchema = z.object({
  sessionId: z.string(),
  statusNote: z.string(),
})
