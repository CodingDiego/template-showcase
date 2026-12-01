import { createUserSchema } from './user.schema'
import { userService } from './user.service'

// Controller: HTTP in, HTTP out. Validation happens here, before the service.
export async function userRoutes(request: Request, pathname: string): Promise<Response | null> {
  if (pathname !== '/api/users') return null
  if (request.method === 'GET') return Response.json(await userService.list())
  if (request.method === 'POST') {
    const parsed = createUserSchema.safeParse(await request.json().catch(() => null))
    if (!parsed.success) return Response.json({ error: parsed.error.issues }, { status: 400 })
    return Response.json(await userService.create(parsed.data), { status: 201 })
  }
  return Response.json({ error: 'Method not allowed' }, { status: 405 })
}
