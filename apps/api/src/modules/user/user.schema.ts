import { z } from 'zod'

export const createUserSchema = z.object({ email: z.email(), name: z.string().min(1).max(255).optional() })

export type CreateUser = z.infer<typeof createUserSchema>
export type User = { id: number; email: string; name: string | null }
