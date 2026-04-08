import { auth } from "@/shared/lib/auth"
import { db } from "@/shared/lib/db"

export async function getTasksByProject(projectId: string) {
  const session = await auth()
  if (!session?.user?.id) return []

  return db.task.findMany({
    where: {
      projectId,
      userId: session.user.id,
    },
    orderBy: [
      { status: 'asc' }, // TODO then IN_PROGRESS then DONE
      { createdAt: 'desc' }
    ]
  })
}
