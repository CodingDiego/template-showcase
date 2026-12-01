import { initTRPC } from '@trpc/server'
import { fetchRequestHandler } from '@trpc/server/adapters/fetch'
import { z } from 'zod'

const t = initTRPC.create()

export const appRouter = t.router({
  hello: t.procedure
    .input(z.object({ name: z.string() }).optional())
    .query(({ input }) => ({ greeting: `Hello ${input?.name ?? 'world'}` })),
})

export type AppRouter = typeof appRouter

export const trpcHandler = (req: Request) =>
  fetchRequestHandler({ endpoint: '/api/trpc', req, router: appRouter, createContext: () => ({}) })
