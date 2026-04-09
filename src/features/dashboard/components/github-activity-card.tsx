import { GitBranch, GitPullRequest, GitCommit, AlertCircle, Activity } from "lucide-react"
import { mockGitHubEvents } from "@/features/github-activity/lib/mock-github-data"

const eventIcons = {
  PushEvent: GitCommit,
  PullRequestEvent: GitPullRequest,
  IssuesEvent: AlertCircle,
  CreateEvent: GitBranch,
}

const eventColors = {
  PushEvent: "text-terminal-green",
  PullRequestEvent: "text-deep-work",
  IssuesEvent: "text-ember",
  CreateEvent: "text-volcanic-glow",
}

export function GitHubActivityCard() {
  return (
    <div className="dashboard-card">
      <h3 className="dashboard-card-title mb-4">
        <Activity className="w-3.5 h-3.5 inline-block mr-1.5 opacity-60" />
        GitHub Activity
      </h3>

      <div className="space-y-1">
        {mockGitHubEvents.slice(0, 5).map((event) => {
          const Icon = eventIcons[event.type]
          const colorClass = eventColors[event.type]
          return (
            <div
              key={event.id}
              className="flex items-start gap-2.5 py-2 px-2 rounded-sm hover:bg-bg-tertiary/50 transition-colors"
            >
              <div className={`mt-0.5 flex-shrink-0 ${colorClass}`}>
                <Icon className="w-3.5 h-3.5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-text-primary truncate">{event.message}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-[10px] font-mono text-text-tertiary truncate">{event.repo}</span>
                  <span className="text-[10px] text-text-tertiary">·</span>
                  <span className="text-[10px] font-mono text-text-tertiary flex-shrink-0">
                    {event.createdAt}
                  </span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}