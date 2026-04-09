import Link from "next/link"
import { ArrowRight, Zap } from "lucide-react"
import type { InProgressTask } from "../queries/dashboard.queries"

type CurrentlyWorkingOnProps = {
  task: InProgressTask | null
}

export function CurrentlyWorkingOn({ task }: CurrentlyWorkingOnProps) {
  const displayTask = task || {
    id: "mock-task",
    title: "Implement auth flow",
    projectName: "Daily Driver",
    tags: ["high"],
    lastContext: "JWT refresh logic done, need to wire up middleware",
  }

  // Remove early return, let it render displayTask

  return (
    <div className="dashboard-card">
      <h3 className="dashboard-card-title">
        <Zap className="w-3.5 h-3.5 inline-block mr-1.5 opacity-60" />
        Currently Working On
      </h3>

      <div className="space-y-3 mt-3">
        <div>
          <p className="text-lg text-text-primary font-medium line-clamp-2">
            {displayTask.title}
          </p>
          <div className="flex items-center gap-2 mt-2">
            <span className="inline-block px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider bg-app-border/50 text-text-secondary rounded-sm">
              {displayTask.projectName}
            </span>
            {displayTask.tags && displayTask.tags.map((tag) => (
              <span key={tag} className="inline-block px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider bg-app-accent/15 text-app-accent rounded-sm">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {displayTask.lastContext && (
          <div className="flex items-start gap-2 px-3 py-2 bg-bg-tertiary/50 border-l-2 border-ember rounded-sm">
            <span className="text-[10px] font-mono text-ember uppercase tracking-wider mt-0.5 flex-shrink-0">Last Context</span>
            <p className="text-xs text-text-secondary leading-relaxed">{displayTask.lastContext}</p>
          </div>
        )}

        <Link
          href="/today/focus"
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono uppercase tracking-wider bg-text-primary text-bg-primary hover:bg-app-accent transition-colors rounded-sm"
        >
          Continue <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  )
}