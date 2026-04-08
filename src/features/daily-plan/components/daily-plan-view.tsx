/* eslint-disable @typescript-eslint/no-explicit-any */
import { getOrCreateTodayPlan } from "../queries/daily-plan.queries"
import { DateHeader } from "./date-header"
import { MorningIntentionInput } from "./morning-intention-input"
import { db } from "@/shared/lib/db"
import { auth } from "@/shared/lib/auth"
import { TodaysFocus } from "./todays-focus"
import { CarryOverBanner } from "./carry-over-banner"
import Link from "next/link"
import { TODAY_STRINGS } from "@/shared/constants/strings"

export async function DailyPlanView() {
  const session = await auth()
  if (!session?.user?.id) return null

  const todayData = await getOrCreateTodayPlan()
  if (!todayData) return null

  const { plan, carryOverCandidates } = todayData

  const planTaskIds = plan.items.map((i: any) => i.taskId)
  
  const allTasks = planTaskIds.length === 0 && plan.items.length === 0
    ? []
    : await db.task.findMany({
    where: {
      userId: session.user.id,
      status: { not: "DONE" }
    },
    include: { project: true },
    orderBy: [
      { priority: 'desc' },
      { createdAt: 'desc' },
    ]
  })

  const availableTasks = allTasks.filter(t => !planTaskIds.includes(t.id)).map(task => ({
    id: task.id,
    title: task.title,
    priority: task.priority,
    estimatedMinutes: task.estimatedMinutes,
    project: {
      name: task.project.name
    }
  }))

  const hasContent = plan.items.length > 0 || availableTasks.length > 0
  if (!hasContent && !carryOverCandidates.length) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
        <p className="font-mono text-sm text-text-tertiary mb-4">
          {TODAY_STRINGS.emptyState.text}
        </p>
        <Link href="/projects" className="font-sans text-sm text-app-accent hover:underline">
          {TODAY_STRINGS.emptyState.linkText}
        </Link>
      </div>
    )
  }

  const planItems = plan.items.map((item: any) => ({
    id: item.id,
    order: item.order,
    carriedOverToNextDay: item.carriedOverToNextDay || false,
    taskId: item.taskId,
    task: {
      title: item.task.title,
      priority: item.task.priority,
      status: item.task.status,
      project: { name: item.task.project.name }
    }
  }))

  return (
    <div className="max-w-2xl animate-fade-in">
      <section className="mt-12 space-y-6">
        <DateHeader userName={session.user.name} />
      </section>

      <div className="mt-12 h-px w-full bg-app-border" />

      <section className="mt-12 space-y-6">
        <MorningIntentionInput 
          dailyPlanId={plan.id}
          initialIntention={plan.morningIntention || ""} 
        />
      </section>

      <div className="mt-12 h-px w-full bg-app-border" />

      {carryOverCandidates.length > 0 && (
        <section className="mt-12 animate-slide-up">
          <CarryOverBanner 
            todayPlanId={plan.id}
            candidates={carryOverCandidates as any} 
          />
        </section>
      )}

      <section className="mt-12">
        <TodaysFocus
          dailyPlanId={plan.id}
          maxTasks={(plan as any).maxTasks ?? 5}
          items={planItems}
          availableTasks={availableTasks}
        />
      </section>
    </div>
  )
}
