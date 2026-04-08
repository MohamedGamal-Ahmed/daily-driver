import { z } from "zod"
import { VALIDATION_STRINGS } from "@/shared/constants/strings"

export const setMorningIntentionSchema = z.object({
  dailyPlanId: z.string().min(1),
  intention: z.string().max(200, VALIDATION_STRINGS.maxLength(200)).optional().or(z.literal("")),
})

export const addTaskToPlanSchema = z.object({
  dailyPlanId: z.string().min(1),
  taskId: z.string().min(1),
  order: z.number().int().min(1).max(5),
})

export const removeTaskFromPlanSchema = z.object({
  dailyPlanItemId: z.string().min(1),
})

export const reorderPlanItemsSchema = z.object({
  dailyPlanId: z.string().min(1),
  items: z.array(z.object({
    id: z.string(),
    order: z.number().int().min(1).max(5)
  })),
})

export const updateMaxTasksSchema = z.object({
  dailyPlanId: z.string().min(1),
  maxTasks: z.number().int().min(1).max(5),
})

export const carryOverTaskSchema = z.object({
  yesterdayItemId: z.string().min(1),
  todayPlanId: z.string().min(1),
})

export const dismissCarryOverSchema = z.object({
  yesterdayItemId: z.string().min(1),
})
