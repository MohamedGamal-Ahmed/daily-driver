import { z } from "zod"
import { VALIDATION_STRINGS } from "@/shared/constants/strings"

export const createProjectSchema = z.object({
  name: z.string().min(1, VALIDATION_STRINGS.minLength(1)).max(50, VALIDATION_STRINGS.maxLength(50)),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/, VALIDATION_STRINGS.invalidColor),
  icon: z.string().min(1, VALIDATION_STRINGS.required),
  description: z.string().max(200, VALIDATION_STRINGS.maxLength(200)).optional().or(z.literal("")),
})

export const updateProjectSchema = createProjectSchema.extend({
  id: z.string(),
})

export const idSchema = z.object({
  id: z.string(),
})
