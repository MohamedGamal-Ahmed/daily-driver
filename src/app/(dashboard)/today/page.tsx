import { DailyPlanView } from "@/features/daily-plan"
import { DailyReflection } from "@/features/daily-plan/components/DailyReflection"
import { NewsFeedWidget } from "@/features/news-feed"

export default function TodayPage() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-12 px-12 py-16">
      <div className="space-y-12">
        <DailyPlanView />
        <div className="rounded-sm border border-app-border bg-bg-secondary p-6">
          <NewsFeedWidget />
        </div>
      </div>
      <div className="border-l border-app-border pl-12">
        <DailyReflection />
      </div>
    </div>
  )
}
