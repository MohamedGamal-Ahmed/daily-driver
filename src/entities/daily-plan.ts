import { z } from "zod"

export enum Mood {
  GREAT = "GREAT",
  GOOD = "GOOD",
  OK = "OK",
  BAD = "BAD",
}

export const dailyPlanSchema = z.object({
  id: z.string().cuid(),
  date: z.date(),
  userId: z.string().cuid(),
  morningIntention: z.string().max(1000).optional(),
  eveningReview: z.string().max(2000).optional(),
  eveningMood: z.nativeEnum(Mood).optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
})

export type DailyPlan = z.infer<typeof dailyPlanSchema>

export const dailyPlanItemSchema = z.object({
  id: z.string().cuid(),
  dailyPlanId: z.string().cuid(),
  taskId: z.string().cuid(),
  order: z.number().int().nonnegative(),
  completed: z.boolean(),
})

export type DailyPlanItem = z.infer<typeof dailyPlanItemSchema>
