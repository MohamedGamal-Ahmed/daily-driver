"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { createTaskSchema } from "../schemas/task.schemas"
import { z } from "zod"
import { createTask } from "../actions/tasks.actions"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/ui/dialog"
import { Textarea } from "@/shared/ui/textarea"
import { Label } from "@/shared/ui/label"
import { useRouter } from "next/navigation"
import { Priority } from "@prisma/client"
import { COMMON_STRINGS, TASKS_STRINGS } from "@/shared/constants/strings"

type FormValues = z.infer<typeof createTaskSchema>

export function CreateTaskDialog({ trigger, projectId }: { trigger?: React.ReactNode, projectId: string }) {
  const [open, setOpen] = useState(false)
  const [isPending, setIsPending] = useState(false)
  const router = useRouter()

  const form = useForm<FormValues>({
    resolver: zodResolver(createTaskSchema),
    defaultValues: {
      title: "",
      projectId,
      description: "",
      priority: Priority.MEDIUM,
      estimatedMinutes: undefined,
    },
  })

  async function onSubmit(data: FormValues) {
    setIsPending(true)
    try {
      const res = await createTask({ ...data, projectId })
      if (res?.success) {
        setOpen(false)
        form.reset()
        router.refresh()
      } else if (res?.error) {
        alert(res.error)
      }
    } catch (e) {
      console.error(e)
      alert("Network Error: Failed to execute request.")
    } finally {
      setIsPending(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={
        (trigger as React.ReactElement) || (
          <button className="px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-bg-primary bg-text-primary hover:bg-app-accent hover:text-white transition-colors rounded-sm">
            {TASKS_STRINGS.newButton}
          </button>
        )
      } />
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">{TASKS_STRINGS.form.createTitle}</DialogTitle>
          <DialogDescription className="font-mono text-[10px] tracking-wider uppercase">
            {TASKS_STRINGS.form.createDescription}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 mt-4">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-xs uppercase tracking-wider text-text-secondary font-mono">
              {TASKS_STRINGS.form.titleLabel}
            </Label>
            <input
              id="title"
              {...form.register("title")}
              className="flex h-10 w-full rounded-sm border border-app-border bg-bg-primary px-3 py-2 text-sm text-text-primary ring-offset-bg-primary placeholder:text-text-tertiary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-app-accent"
              placeholder={TASKS_STRINGS.form.titlePlaceholder}
            />
            {form.formState.errors.title && (
              <p className="font-mono text-[10px] text-[#EF4444] mt-1">{form.formState.errors.title.message}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-xs uppercase tracking-wider text-text-secondary font-mono">
                {TASKS_STRINGS.form.priorityLabel}
              </Label>
              <div className="flex gap-2">
                {(Object.values(Priority) as Priority[]).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => form.setValue("priority", p)}
                    className={`flex-1 rounded-sm py-2 font-mono text-[10px] tracking-widest transition-colors border ${
                      form.watch("priority") === p 
                        ? "border-app-accent bg-app-accent/10 text-text-primary" 
                        : "border-app-border text-text-secondary hover:border-text-secondary"
                    }`}
                  >
                    {TASKS_STRINGS.priority[p]}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="estimatedMinutes" className="text-xs uppercase tracking-wider text-text-secondary font-mono flex items-center justify-between">
                <span>{TASKS_STRINGS.form.estimatedMinutesLabel}</span>
              </Label>
              <input
                id="estimatedMinutes"
                type="number"
                {...form.register("estimatedMinutes", { valueAsNumber: true })}
                className="flex h-10 w-full rounded-sm border border-app-border bg-bg-primary px-3 py-2 text-sm text-text-primary ring-offset-bg-primary placeholder:text-text-tertiary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-app-accent font-mono"
                placeholder={TASKS_STRINGS.form.estimatedMinutesPlaceholder}
              />
              {form.formState.errors.estimatedMinutes && (
                <p className="font-mono text-[10px] text-[#EF4444] mt-1">{form.formState.errors.estimatedMinutes.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-xs uppercase tracking-wider text-text-secondary font-mono">
              {TASKS_STRINGS.form.descriptionLabel}
            </Label>
            <Textarea
              id="description"
              {...form.register("description")}
              className="resize-none rounded-sm border-app-border bg-bg-primary text-text-primary focus-visible:ring-app-accent placeholder:text-text-tertiary"
              placeholder={TASKS_STRINGS.form.descriptionPlaceholder}
              rows={2}
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full py-3 font-mono text-xs uppercase tracking-wider text-bg-primary bg-text-primary hover:bg-app-accent hover:text-white transition-colors rounded-sm disabled:opacity-50"
          >
            {isPending ? COMMON_STRINGS.states.saving : COMMON_STRINGS.actions.save}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
