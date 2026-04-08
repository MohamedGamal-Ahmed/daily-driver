import { ProjectsList } from "@/features/projects/components/projects-list"
import { CreateProjectDialog } from "@/features/projects/components/create-project-dialog"
import { PROJECTS_STRINGS } from "@/shared/constants/strings"

export default function ProjectsPage() {
  return (
    <div className="flex flex-col min-h-dvh">
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-10 border-b border-app-border bg-bg-secondary/30">
        <div>
          <h1 className="font-display text-4xl text-text-primary tracking-tight">{PROJECTS_STRINGS.title}</h1>
          <p className="mt-2 font-mono text-[10px] tracking-widest text-text-tertiary uppercase">{PROJECTS_STRINGS.subtitle}</p>
        </div>
        <CreateProjectDialog />
      </header>

      {/* Content */}
      <div className="p-8">
        <ProjectsList />
      </div>
    </div>
  )
}
