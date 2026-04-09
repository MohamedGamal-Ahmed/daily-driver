export type GitHubEvent = {
  id: string
  type: "PushEvent" | "PullRequestEvent" | "IssuesEvent" | "CreateEvent"
  repo: string
  message: string
  createdAt: string
}

export const mockGitHubEvents: GitHubEvent[] = [
  {
    id: "1",
    type: "PushEvent",
    repo: "daily-driver/daily-driver",
    message: "Add FocusTimer component",
    createdAt: "2h ago",
  },
  {
    id: "2",
    type: "PullRequestEvent",
    repo: "daily-driver/daily-driver",
    message: "Merge feature/habits into main",
    createdAt: "5h ago",
  },
  {
    id: "3",
    type: "IssuesEvent",
    repo: "daily-driver/daily-driver",
    message: "Closed: Add Pomodoro timer",
    createdAt: "1d ago",
  },
  {
    id: "4",
    type: "CreateEvent",
    repo: "daily-driver/daily-driver",
    message: "Created branch: feature/command-palette",
    createdAt: "1d ago",
  },
]
