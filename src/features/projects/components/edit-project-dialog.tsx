"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { updateProjectSchema } from "../schemas/project.schemas"
import { z } from "zod"
import { updateProject } from "../actions/projects.actions"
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
import { COMMON_STRINGS, PROJECTS_STRINGS } from "@/shared/constants/strings"

const CURATED_EMOJIS = ["💻", "🚀", "📚", "🎯", "⚡", "🔥", "🌱", "🎨", "📊", "🛠️", "🧪", "💼", "✍️", "🎬", "📱", "🌐"]
const CURATED_COLORS = ["#FF5722", "#84CC16", "#06B6D4", "#A855F7", "#EC4899", "#F59E0B", "#EF4444", "#14B8A6"]

type FormValues = z.infer<typeof updateProjectSchema>

interface EditProjectDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  project: {
    id: string
    name: string
    color: string
    icon: string
    description: string | null
  }
}

export function EditProjectDialog({ open, onOpenChange, project }: EditProjectDialogProps) {
  const [isPending, setIsPending] = useState(false)
  const router = useRouter()

  const form = useForm<FormValues>({
    resolver: zodResolver(updateProjectSchema),
    defaultValues: {
      id: project.id,
      name: project.name,
      color: project.color,
      icon: project.icon,
      description: project.description || "",
    },
  })

  async function onSubmit(data: FormValues) {
    setIsPending(true)
    try {
      const res = await updateProject(data)
      if (res?.success) {
        onOpenChange(false)
        router.refresh()
      } else if (res?.error) {
        // ...
      }
    } finally {
      setIsPending(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">{PROJECTS_STRINGS.form.editTitle}</DialogTitle>
          <DialogDescription className="font-mono text-[10px] tracking-wider uppercase">
            {PROJECTS_STRINGS.form.editDescription}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 mt-4">
          <div className="space-y-2">
            <Label htmlFor="edit-name" className="text-xs uppercase tracking-wider text-text-secondary font-mono">
              {PROJECTS_STRINGS.form.nameLabel}
            </Label>
            <input
              id="edit-name"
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
            <Label htmlFor="edit-desc" className="text-xs uppercase tracking-wider text-text-secondary font-mono">
              {PROJECTS_STRINGS.form.descriptionLabel}
            </Label>
            <Textarea
              id="edit-desc"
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
            {isPending ? COMMON_STRINGS.states.saving : COMMON_STRINGS.actions.save}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
