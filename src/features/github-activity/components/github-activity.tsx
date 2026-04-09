import { GitBranch, GitPullRequest, GitCommit, AlertCircle } from "lucide-react"
import { mockGitHubEvents } from "../lib/mock-github-data"

const eventIcons = {
  PushEvent: GitCommit,
  PullRequestEvent: GitPullRequest,
  IssuesEvent: AlertCircle,
  CreateEvent: GitBranch,
}

export function GitHubActivity() {
  return (
    <div className="space-y-4">
      <h3 className="text-xs font-medium tracking-[0.1em] text-text-secondary uppercase">
        GitHub
      </h3>

      <div className="space-y-2">
        {mockGitHubEvents.map((event) => {
          const Icon = eventIcons[event.type]
          return (
            <div
              key={event.id}
              className="flex items-start gap-2 py-1.5 px-2 rounded-sm hover:bg-bg-tertiary transition-colors"
            >
              <Icon className="w-3.5 h-3.5 text-text-tertiary mt-0.5 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-text-primary truncate">{event.message}</p>
                <p className="text-xs text-text-tertiary truncate">{event.repo}</p>
              </div>
              <span className="text-[10px] font-mono text-text-tertiary flex-shrink-0">
                {event.createdAt}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
