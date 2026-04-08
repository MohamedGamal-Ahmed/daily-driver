"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { createProjectSchema } from "../schemas/project.schemas"
import { z } from "zod"
import { createProject } from "../actions/projects.actions"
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
import { COMMON_STRINGS, PROJECTS_STRINGS } from "@/shared/constants/strings"

const CURATED_EMOJIS = ["💻", "🚀", "📚", "🎯", "⚡", "🔥", "🌱", "🎨", "📊", "🛠️", "🧪", "💼", "✍️", "🎬", "📱", "🌐"]
const CURATED_COLORS = ["#FF5722", "#84CC16", "#06B6D4", "#A855F7", "#EC4899", "#F59E0B", "#EF4444", "#14B8A6"]

type FormValues = z.infer<typeof createProjectSchema>

export function CreateProjectDialog({ trigger }: { trigger?: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  const [isPending, setIsPending] = useState(false)
  const router = useRouter()

  const form = useForm<FormValues>({
    resolver: zodResolver(createProjectSchema),
    defaultValues: {
      name: "",
      color: CURATED_COLORS[0],
      icon: CURATED_EMOJIS[0],
      description: "",
    },
  })

  async function onSubmit(data: FormValues) {
    setIsPending(true)
    try {
      const res = await createProject(data)
      if (res?.success) {
        setOpen(false)
        form.reset()
        router.refresh()
      } else if (res?.error) {
        alert(res.error)
      }
    } catch (e) {
      console.error(e)
      alert("Network Error: Failed to execute request. If you have extensions like ad-blockers or interceptors, please disable them.")
    } finally {
      setIsPending(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={
        (trigger as React.ReactElement) || (
          <button className="px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-bg-primary bg-text-primary hover:bg-app-accent hover:text-white transition-colors rounded-sm">
            {PROJECTS_STRINGS.newButton}
          </button>
        )
      } />
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">{PROJECTS_STRINGS.form.createTitle}</DialogTitle>
          <DialogDescription className="font-mono text-[10px] tracking-wider uppercase">
            {PROJECTS_STRINGS.form.createDescription}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 mt-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-xs uppercase tracking-wider text-text-secondary font-mono">
              {PROJECTS_STRINGS.form.nameLabel}
            </Label>
            <input
              id="name"
              {...form.register("name")}
              className="flex h-10 w-full rounded-sm border border-app-border bg-bg-primary px-3 py-2 text-sm text-text-primary ring-offset-bg-primary placeholder:text-text-tertiary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-app-accent"
              placeholder={PROJECTS_STRINGS.form.namePlaceholder}
            />
            {form.formState.errors.name && (
              <p className="font-mono text-[10px] text-[#EF4444] mt-1">{form.formState.errors.name.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label className="text-xs uppercase tracking-wider text-text-secondary font-mono">
              {PROJECTS_STRINGS.form.iconLabel}
            </Label>
            <div className="grid grid-cols-8 gap-2">
              {CURATED_EMOJIS.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => form.setValue("icon", emoji)}
                  className={`flex h-8 w-8 items-center justify-center rounded-sm text-lg transition-colors ${
                    form.watch("icon") === emoji ? "bg-app-border" : "hover:bg-app-border/50"
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>
            {form.formState.errors.icon && (
              <p className="font-mono text-[10px] text-[#EF4444] mt-1">{form.formState.errors.icon.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label className="text-xs uppercase tracking-wider text-text-secondary font-mono">
              {PROJECTS_STRINGS.form.colorLabel}
            </Label>
            <div className="flex gap-2">
              {CURATED_COLORS.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  onClick={() => form.setValue("color", hex)}
                  className="h-6 w-6 rounded-sm ring-offset-bg-secondary transition-all"
                  style={{ 
                    backgroundColor: hex,
                    boxShadow: form.watch("color") === hex ? `0 0 0 2px var(--bg-secondary), 0 0 0 4px ${hex}` : "none"
                  }}
                />
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-xs uppercase tracking-wider text-text-secondary font-mono">
              {PROJECTS_STRINGS.form.descriptionLabel}
            </Label>
            <Textarea
              id="description"
              {...form.register("description")}
              className="resize-none rounded-sm border-app-border bg-bg-primary text-text-primary focus-visible:ring-app-accent placeholder:text-text-tertiary"
              placeholder={PROJECTS_STRINGS.form.descriptionPlaceholder}
              rows={3}
            />
            {form.formState.errors.description && (
              <p className="font-mono text-[10px] text-[#EF4444] mt-1">{form.formState.errors.description.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full py-3 font-mono text-xs uppercase tracking-wider text-bg-primary bg-text-primary hover:bg-app-accent hover:text-white transition-colors rounded-sm disabled:opacity-50"
          >
            {isPending ? COMMON_STRINGS.states.creating : COMMON_STRINGS.actions.create}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
