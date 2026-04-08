import { CreateProjectDialog } from "./create-project-dialog"
import { PROJECTS_STRINGS } from "@/shared/constants/strings"

export function EmptyProjectsState() {
  return (
    <div className="flex w-full flex-col items-center justify-center py-32 px-4 text-center">
      <h2 className="font-display text-4xl text-text-primary tracking-tight mb-2">
        {PROJECTS_STRINGS.empty.title}
      </h2>
      <p className="font-mono text-xs uppercase tracking-widest text-text-tertiary mb-10">
        {PROJECTS_STRINGS.empty.subtitle}
      </p>
      <CreateProjectDialog trigger={<button className="px-6 py-3 font-mono text-xs uppercase tracking-wider text-bg-primary bg-text-primary hover:bg-app-accent hover:text-white transition-colors rounded-sm">
        {PROJECTS_STRINGS.empty.cta}
      </button>} />
    </div>
  )
}
