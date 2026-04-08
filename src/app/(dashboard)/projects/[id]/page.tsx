import { db } from "@/shared/lib/db"
import { notFound } from "next/navigation"
import Link from "next/link"
import { TasksList } from "@/features/tasks/components/tasks-list"
import { CreateTaskDialog } from "@/features/tasks/components/create-task-dialog"
import { auth } from "@/shared/lib/auth"
import { DASHBOARD_STRINGS } from "@/shared/constants/strings"

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await auth()
  if (!session?.user) return null

  const resolvedParams = await params
  const { id } = resolvedParams

  const project = await db.project.findUnique({
    where: { 
      id,
      userId: session.user.id
    }
  })

  if (!project) notFound()

  return (
    <div className="flex flex-col min-h-dvh">
      {/* Header */}
      <header className="flex flex-col px-8 py-10 border-b border-app-border bg-bg-secondary/30">
        <Link href="/projects" className="font-mono text-[10px] uppercase tracking-widest text-text-tertiary hover:text-text-primary transition-colors mb-6">
          {DASHBOARD_STRINGS.backToProjects}
        </Link>
        <div className="flex items-end justify-between">
          <div className="flex items-center gap-4">
            <span className="text-4xl">{project.icon}</span>
            <div>
              <h1 className="font-display text-4xl text-text-primary tracking-tight">{project.name}</h1>
              {project.description && (
                <p className="mt-2 font-mono text-[10px] tracking-widest text-text-tertiary">{project.description}</p>
              )}
            </div>
          </div>
          <CreateTaskDialog projectId={project.id} />
        </div>
      </header>

      {/* Content */}
      <div className="p-8 max-w-4xl">
        <TasksList projectId={project.id} />
      </div>
    </div>
  )
}
