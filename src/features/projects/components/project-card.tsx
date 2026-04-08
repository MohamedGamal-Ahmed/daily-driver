"use client"

import { useState } from "react"
import Link from "next/link"
import { Popover, PopoverContent, PopoverTrigger } from "@/shared/ui/popover"
import { archiveProject, deleteProject } from "../actions/projects.actions"
import { EditProjectDialog } from "./edit-project-dialog"
import { useRouter } from "next/navigation"
import { COMMON_STRINGS, PROJECTS_STRINGS } from "@/shared/constants/strings"

interface ProjectCardProps {
  project: {
    id: string
    name: string
    color: string
    icon: string
    description: string | null
    _count: {
      tasks: number
    }
  }
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [openSettings, setOpenSettings] = useState(false)
  const [openEdit, setOpenEdit] = useState(false)
  const [isPending, setIsPending] = useState(false)
  const router = useRouter()

  async function handleArchive() {
    setIsPending(true)
    await archiveProject({ id: project.id })
    setOpenSettings(false)
    setIsPending(false)
    router.refresh()
  }

  async function handleDelete() {
    setIsPending(true)
    try {
      await deleteProject({ id: project.id })
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : COMMON_STRINGS.error.failedToDelete
      alert(message)
    } finally {
      setOpenSettings(false)
      setIsPending(false)
      router.refresh()
    }
  }

  return (
    <>
      <div 
        className="group relative flex flex-col rounded-sm border border-app-border bg-bg-secondary p-6 transition-all hover:border-app-accent/50 cursor-pointer"
      >
        <div className="absolute top-4 right-4 z-10" onClick={(e) => e.stopPropagation()}>
          <Popover open={openSettings} onOpenChange={setOpenSettings}>
            <PopoverTrigger render={
              <button className="flex h-6 w-6 items-center justify-center text-text-tertiary hover:text-text-primary transition-colors">
                •••
              </button>
            } />
            <PopoverContent align="end" className="w-36 p-1">
              <button 
                onClick={() => { setOpenSettings(false); setOpenEdit(true); }}
                className="w-full text-left px-2 py-1.5 text-xs font-mono uppercase tracking-wider text-text-secondary hover:bg-app-border hover:text-text-primary rounded-xs transition-colors"
              >
                {COMMON_STRINGS.actions.edit}
              </button>
              <button 
                onClick={handleArchive}
                disabled={isPending}
                className="w-full text-left px-2 py-1.5 text-xs font-mono uppercase tracking-wider text-text-secondary hover:bg-app-border hover:text-text-primary rounded-xs transition-colors"
              >
                {COMMON_STRINGS.actions.archive}
              </button>
              <button 
                onClick={handleDelete}
                disabled={isPending}
                className="w-full text-left px-2 py-1.5 text-xs font-mono uppercase tracking-wider text-[#EF4444] hover:bg-[#EF4444]/10 rounded-xs transition-colors"
                title={project._count.tasks > 0 ? PROJECTS_STRINGS.errors.hasTasksCannotDelete : ""}
              >
                {COMMON_STRINGS.actions.delete}
              </button>
            </PopoverContent>
          </Popover>
        </div>

        <Link href={`/projects/${project.id}`} className="absolute inset-0 z-0" aria-label={`View ${project.name}`} />

        <div className="mb-4 text-4xl">{project.icon}</div>
        
        <h3 className="font-display text-2xl text-text-primary tracking-tight mb-2 line-clamp-1">
          {project.name}
        </h3>
        
        {project.description && (
          <p className="text-sm text-text-tertiary line-clamp-2 mb-4 flex-1">
            {project.description}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between border-t border-app-border/50 pt-4">
          <span className="font-mono text-[10px] uppercase tracking-widest text-text-secondary">
            {PROJECTS_STRINGS.taskCount(project._count.tasks)}
          </span>
          <div className="h-2 w-2 rounded-sm" style={{ backgroundColor: project.color }} />
        </div>
      </div>

      <EditProjectDialog open={openEdit} onOpenChange={setOpenEdit} project={project} />
    </>
  )
}
