/* eslint-disable @typescript-eslint/no-explicit-any */
"use server"

import { db } from "@/shared/lib/db"
import { auth } from "@/shared/lib/auth"
import { safeAction } from "@/shared/lib/safe-action"
import { revalidatePath } from "next/cache"
import { startOfDay } from "date-fns"
import { TODAY_STRINGS } from "@/shared/constants/strings"
import {
  addTaskToPlanSchema,
  removeTaskFromPlanSchema,
  updateMaxTasksSchema,
  setMorningIntentionSchema,
  carryOverTaskSchema,
  dismissCarryOverSchema
} from "../schemas/daily-plan.schemas"

export const addTaskToPlan = safeAction(addTaskToPlanSchema, async (data) => {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")

  // Check if today's plan exists and respects capacity limit
  const plan = await db.dailyPlan.findUnique({
    where: { id: data.dailyPlanId },
    include: { items: true }
  })
  if (!plan) throw new Error(TODAY_STRINGS.errors.planNotFound)

  if (plan.items.length >= (plan as any).maxTasks) {
    throw new Error("Cannot add more tasks than the daily maximum.")
  }

  const existingItem = plan.items.find((i: any) => i.taskId === data.taskId)
  if (existingItem) {
    throw new Error("Task is already in today's plan.")
  }

  // Find actual task to ensure it's not DONE
  const task = await db.task.findUnique({ where: { id: data.taskId } })
  if (!task) throw new Error("Task not found.")
  if (task.status === "DONE") throw new Error("Cannot add completed tasks.")

  const newItem = await db.dailyPlanItem.create({
    data: {
      dailyPlanId: data.dailyPlanId,
      taskId: data.taskId,
      order: data.order,
      completed: false, // Start fresh state for today
    }
  })

  // Set task to IN_PROGRESS so it's active
  if (task.status === "TODO") {
    await db.task.update({
      where: { id: data.taskId },
      data: { status: "IN_PROGRESS" }
    })
  }

  revalidatePath("/today")
  return { item: newItem }
})

export const removeTaskFromPlan = safeAction(removeTaskFromPlanSchema, async (data) => {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")

  const planItem = await db.dailyPlanItem.findUnique({
    where: { id: data.dailyPlanItemId },
    include: { dailyPlan: true }
  })
  if (!planItem) throw new Error("Plan item not found.")
  
  // Ensure the user owns this plan
  if (planItem.dailyPlan.userId !== session.user.id) {
    throw new Error("Unauthorized")
  }

  await db.dailyPlanItem.delete({
    where: { id: data.dailyPlanItemId }
  })

  // Optional: check if task is in other uncompleted plans, if not change status back to TODO?
  // Kept simple: UI allows user to re-pick, task stays IN_PROGRESS

  revalidatePath("/today")
  return { success: true }
})

export const updateMaxTasks = safeAction(updateMaxTasksSchema, async (data) => {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")

  const plan = await db.dailyPlan.findUnique({
    where: { id: data.dailyPlanId },
    include: { items: true }
  })
  if (!plan || plan.userId !== session.user.id) throw new Error("Unauthorized")

  if (plan.items.length > data.maxTasks) {
    throw new Error(TODAY_STRINGS.errors.removeFirst)
  }

  const updated = await db.dailyPlan.update({
    where: { id: plan.id },
    data: { maxTasks: data.maxTasks } as any,
  })

  revalidatePath("/today")
  return { plan: updated }
})

export const saveMorningIntention = safeAction(setMorningIntentionSchema, async (data) => {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")

  const updated = await db.dailyPlan.update({
    where: { id: data.dailyPlanId },
    data: { morningIntention: data.intention }
  })

  revalidatePath("/today")
  return { plan: updated }
})

export const handleCarryOverTask = safeAction(carryOverTaskSchema, async (data) => {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")

  const yesterdayItem = await db.dailyPlanItem.findUnique({
    where: { id: data.yesterdayItemId },
    include: { task: true }
  })
  if (!yesterdayItem) throw new Error("Item not found")

  // Ensure they have room today
  const today = startOfDay(new Date())
  const todayPlan = await db.dailyPlan.findUnique({
    where: { userId_date: { userId: session.user.id, date: today } },
    include: { items: true }
  })
  if (!todayPlan) throw new Error(TODAY_STRINGS.errors.planNotFound)

  if (todayPlan.items.length >= (todayPlan as any).maxTasks) {
    // Optionally we can auto-bump maxTasks if it doesn't exceed 5
    if ((todayPlan as any).maxTasks < 5) {
      await db.dailyPlan.update({ where: { id: todayPlan.id }, data: { maxTasks: (todayPlan as any).maxTasks + 1 } as any })
    } else {
      throw new Error("Cannot add more tasks than the daily maximum.")
    }
  }

  const nextOrder = Math.max(0, ...todayPlan.items.map((i: any) => i.order)) + 1

  await db.$transaction([
    db.dailyPlanItem.update({
      where: { id: yesterdayItem.id },
      data: { carriedOverToNextDay: true } as any,
    }),
    db.dailyPlanItem.create({
      data: {
        dailyPlanId: todayPlan.id,
        taskId: yesterdayItem.taskId,
        order: nextOrder,
        completed: false, // Fresh for today
      }
    })
  ])

  revalidatePath("/today")
  return { success: true }
})

export const dismissCarryOverTask = safeAction(dismissCarryOverSchema, async (data) => {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")

  const item = await db.dailyPlanItem.findUnique({
    where: { id: data.yesterdayItemId }
  })
  if (!item) throw new Error("Item not found")

  await db.dailyPlanItem.update({
    where: { id: item.id },
    data: { dismissedFromCarryOver: true } as any,
  })

  revalidatePath("/today")
  return { success: true }
})
