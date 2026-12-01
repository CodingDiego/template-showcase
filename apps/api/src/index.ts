import { app } from './app'

const port = Number(process.env.PORT ?? 3001)
Bun.serve({ port, fetch: app.fetch })
console.log(`API on http://localhost:${port}`)
