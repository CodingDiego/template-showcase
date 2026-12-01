import { trpcHandler } from './trpc'
import { userRoutes } from './modules/user'

// Every /api/* request in the app goes through here, whatever framework mounts it.
export async function handle(request: Request): Promise<Response> {
  const { pathname } = new URL(request.url)
  if (pathname === '/api/health') return Response.json({ ok: true })
  if (pathname.startsWith('/api/trpc')) return trpcHandler(request)
  const users = await userRoutes(request, pathname)
  if (users) return users
  return Response.json({ error: 'Not found' }, { status: 404 })
}
