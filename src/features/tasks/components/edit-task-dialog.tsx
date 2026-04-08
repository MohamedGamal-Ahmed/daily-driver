"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { updateTaskSchema } from "../schemas/task.schemas"
import { z } from "zod"
import { updateTask } from "../actions/tasks.actions"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog"
import { Textarea } from "@/shared/ui/textarea"
import { Label } from "@/shared/ui/label"
import { useRouter } from "next/navigation"
import { Priority } from "@prisma/client"

type FormValues = z.infer<typeof updateTaskSchema>

interface EditTaskDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  task: {
    id: string
    title: string
    projectId: string
    description: string | null
    priority: Priority
    estimatedMinutes: number | null
  }
}

export function EditTaskDialog({ open, onOpenChange, task }: EditTaskDialogProps) {
  const [isPending, setIsPending] = useState(false)
  const router = useRouter()

  const form = useForm<FormValues>({
    resolver: zodResolver(updateTaskSchema),
    defaultValues: {
      id: task.id,
      title: task.title,
      projectId: task.projectId,
      description: task.description || "",
      priority: task.priority,
      estimatedMinutes: task.estimatedMinutes || undefined,
    },
  })

  async function onSubmit(data: FormValues) {
    setIsPending(true)
    try {
      const res = await updateTask(data)
      if (res?.success) {
        onOpenChange(false)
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
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">Edit Task</DialogTitle>
          <DialogDescription className="font-mono text-[10px] tracking-wider uppercase">
            Update task details.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 mt-4">
          <div className="space-y-2">
            <Label htmlFor="edit-task-title" className="text-xs uppercase tracking-wider text-text-secondary font-mono">
              Title
            </Label>
            <input
              id="edit-task-title"
              {...form.register("title")}
              className="flex h-10 w-full rounded-sm border border-app-border bg-bg-primary px-3 py-2 text-sm text-text-primary ring-offset-bg-primary placeholder:text-text-tertiary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-app-accent"
            />
            {form.formState.errors.title && (
              <p className="font-mono text-[10px] text-[#EF4444] mt-1">{form.formState.errors.title.message}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-xs uppercase tracking-wider text-text-secondary font-mono">
                Priority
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
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-task-est" className="text-xs uppercase tracking-wider text-text-secondary font-mono flex items-center justify-between">
                <span>Est. Minutes</span>
                <span className="text-[9px] text-text-tertiary">Optional</span>
              </Label>
              <input
                id="edit-task-est"
                type="number"
                {...form.register("estimatedMinutes", { valueAsNumber: true })}
                className="flex h-10 w-full rounded-sm border border-app-border bg-bg-primary px-3 py-2 text-sm text-text-primary ring-offset-bg-primary placeholder:text-text-tertiary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-app-accent font-mono"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-task-desc" className="text-xs uppercase tracking-wider text-text-secondary font-mono">
              Notes (Optional)
            </Label>
            <Textarea
              id="edit-task-desc"
              {...form.register("description")}
              className="resize-none rounded-sm border-app-border bg-bg-primary text-text-primary focus-visible:ring-app-accent placeholder:text-text-tertiary"
              rows={2}
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full py-3 font-mono text-xs uppercase tracking-wider text-bg-primary bg-text-primary hover:bg-app-accent hover:text-white transition-colors rounded-sm disabled:opacity-50"
          >
            {isPending ? "SAVING..." : "SAVE CHANGES"}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
