import { Hono } from 'hono'
import { handle } from './handler'

export const app = new Hono()

app.all('/api/*', (c) => handle(c.req.raw))
