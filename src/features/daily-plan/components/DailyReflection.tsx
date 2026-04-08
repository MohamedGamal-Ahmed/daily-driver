import { InProgressTask } from "./InProgressTask"
import { CompletedToday } from "./CompletedToday"
import { WeekProgress } from "./WeekProgress"
import { Streak } from "./Streak"
import { auth } from "@/shared/lib/auth"
import { getWeekProgress } from "../queries/reflection.queries"
import { ReflectionAnimationWrapper } from "./ReflectionAnimationWrapper"

export async function DailyReflection() {
  const session = await auth()
  if (!session?.user?.id) return null

  const { totalPicks, completedPicks } = await getWeekProgress(session.user.id)

  return (
    <ReflectionAnimationWrapper>
      <div className="space-y-12">
        <div className="mt-12">
          <InProgressTask />
        </div>

        <div>
          <CompletedToday />
        </div>

        <div>
          <WeekProgress totalPicks={totalPicks} completedPicks={completedPicks} />
        </div>

        <div>
          <Streak />
        </div>
      </div>
    </ReflectionAnimationWrapper>
  )
}
