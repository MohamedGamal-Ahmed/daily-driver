import { DailyPlanView } from "@/features/daily-plan"
import { DailyReflection } from "@/features/daily-plan/components/DailyReflection"

export default function TodayPage() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-12 px-12 py-16">
      <div>
        <DailyPlanView />
      </div>
      <div className="border-l border-app-border pl-12">
        <DailyReflection />
      </div>
    </div>
  )
}
