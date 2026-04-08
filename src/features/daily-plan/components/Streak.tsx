import { auth } from "@/shared/lib/auth"
import { getStreak } from "../queries/reflection.queries"
import { TODAY_STRINGS } from "@/shared/constants/strings"

export async function Streak() {
  const session = await auth()
  if (!session?.user?.id) return null

  const streak = await getStreak(session.user.id)

  return (
    <div className="space-y-4">
      <p className="font-mono text-[10px] tracking-[0.2em] text-text-tertiary uppercase">
        {TODAY_STRINGS.reflection.streak}
      </p>
      
      <div className="space-y-1">
        <p className="font-display text-5xl font-light text-text-primary leading-none">
          {streak}
        </p>
        <p className="font-mono text-[10px] tracking-[0.2em] text-text-tertiary uppercase">
          {TODAY_STRINGS.reflection.days}
        </p>
        {streak >= 7 && (
          <p className="font-mono text-[10px] text-text-tertiary uppercase mt-2">
            {TODAY_STRINGS.reflection.streakNotice(streak)}
          </p>
        )}
      </div>
    </div>
  )
}
