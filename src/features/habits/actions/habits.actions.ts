"use server"

import { auth } from "@/shared/lib/auth"
import { db } from "@/shared/lib/db"
import { safeAction } from "@/shared/lib/safe-action"
import { revalidatePath } from "next/cache"
import { createHabitSchema, deleteHabitSchema, toggleHabitSchema } from "../schemas/habits.schemas"

export const createHabit = safeAction(createHabitSchema, async (data) => {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")

  const maxOrder = await db.habit.aggregate({
    where: { userId: session.user.id },
    _max: { order: true },
  })

  const habit = await db.habit.create({
    data: {
      name: data.name,
      icon: data.icon,
      order: (maxOrder._max.order ?? -1) + 1,
      userId: session.user.id,
    },
  })

  revalidatePath("/dashboard")
  revalidatePath("/today")
  revalidatePath("/")
  return habit
})

export const toggleHabit = safeAction(toggleHabitSchema, async ({ habitId, date }) => {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")

  const habit = await db.habit.findUnique({ where: { id: habitId } })
  if (habit?.userId !== session.user.id) throw new Error("Unauthorized")

  const parsedDate = new Date(date)
  parsedDate.setHours(0, 0, 0, 0)

  const existing = await db.habitCompletion.findUnique({
    where: { habitId_date: { habitId, date: parsedDate } },
  })

  if (existing) {
    await db.habitCompletion.delete({
      where: { habitId_date: { habitId, date: parsedDate } },
    })
    revalidatePath("/dashboard")
    revalidatePath("/today")
    revalidatePath("/")
    return { completed: false }
  } else {
    await db.habitCompletion.create({
      data: { habitId, date: parsedDate },
    })
    revalidatePath("/dashboard")
    revalidatePath("/today")
    revalidatePath("/")
    return { completed: true }
  }
})

export const deleteHabit = safeAction(deleteHabitSchema, async ({ id }) => {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")

  const habit = await db.habit.findUnique({ where: { id } })
  if (habit?.userId !== session.user.id) throw new Error("Unauthorized")

  await db.habit.delete({ where: { id } })
  revalidatePath("/dashboard")
  revalidatePath("/today")
  revalidatePath("/")
  return { success: true }
})
