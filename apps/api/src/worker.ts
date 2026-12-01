import { app } from './app'
import { envError } from './env'

// Secrets are only readable per request on Workers, so the environment is checked here, not on import.
export default {
  fetch(...args: Parameters<typeof app.fetch>) {
    const error = envError()
    return error ? Response.json({ error }, { status: 500 }) : app.fetch(...args)
  },
}
