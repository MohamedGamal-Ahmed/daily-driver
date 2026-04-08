import { auth } from "@/shared/lib/auth"
import { db } from "@/shared/lib/db"
import { ProjectStatus } from "@prisma/client"

export async function getProjects() {
  const session = await auth()
  if (!session?.user?.id) return []

  return db.project.findMany({
    where: {
      userId: session.user.id,
      status: ProjectStatus.ACTIVE,
    },
    include: {
      _count: {
        select: { tasks: true }
      }
    },
    orderBy: {
      createdAt: "desc"
    }
  })
}
