import { z } from "zod"

export type ActionState<T> =
  | { success: true; data: T }
  | { success: false; error: string; fieldErrors?: Record<string, string[] | undefined> }

export function safeAction<TInput, TOutput>(
  schema: z.ZodSchema<TInput>,
  handler: (validatedInput: TInput) => Promise<TOutput>
) {
  return async (input: unknown): Promise<ActionState<TOutput>> => {
    try {
      const result = schema.safeParse(input)
      if (!result.success) {
        return {
          success: false,
          error: "Validation error",
          fieldErrors: result.error.flatten().fieldErrors,
        }
      }

      const data = await handler(result.data)
      return { success: true, data }
    } catch (error) {
      if (error instanceof Error) {
        return { success: false, error: error.message }
      }
      return { success: false, error: "Something went wrong" }
    }
  }
}
