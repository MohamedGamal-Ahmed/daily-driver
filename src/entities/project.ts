import { z } from "zod"

export enum ProjectStatus {
  ACTIVE = "ACTIVE",
  PAUSED = "PAUSED",
  ARCHIVED = "ARCHIVED",
}

export const projectSchema = z.object({
  id: z.string().cuid(),
  name: z.string().min(1).max(100),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  icon: z.string().min(1).max(4),
  description: z.string().max(500).optional(),
  status: z.nativeEnum(ProjectStatus),
  userId: z.string().cuid(),
  createdAt: z.date(),
  updatedAt: z.date(),
})

export type Project = z.infer<typeof projectSchema>

export const createProjectSchema = projectSchema.omit({
  id: true,
  userId: true,
  createdAt: true,
  updatedAt: true,
})

export type CreateProjectInput = z.infer<typeof createProjectSchema>
