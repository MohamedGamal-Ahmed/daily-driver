import { z } from "zod"

export const createHabitSchema = z.object({
  name: z.string().min(1).max(50),
  icon: z.string().max(4).default("✦"),
})

export const toggleHabitSchema = z.object({
  habitId: z.string(),
  date: z.string(),
})

export const deleteHabitSchema = z.object({
  id: z.string(),
})

export const reorderHabitsSchema = z.object({
  orderedIds: z.array(z.string()),
})
