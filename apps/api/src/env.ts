import { createEnv } from '@t3-oss/env-core'
import { z } from 'zod'

const options = {
  server: {
    DATABASE_URL: z.string().min(1),
  },
  runtimeEnv: process.env,
  emptyStringAsUndefined: true,
}

// Cloudflare runs this module when the Worker is uploaded, before its secrets exist, so importing it
// never throws. Requests check the environment instead: see envError() and src/worker.ts.
export const env = createEnv({ ...options, skipValidation: true })

let valid = false
// Why this request's environment is invalid, or null. Details go to the Worker logs.
export function envError() {
  if (valid || process.env.SKIP_ENV_VALIDATION) return null
  try {
    createEnv(options)
    valid = true
    return null
  } catch {
    return 'Invalid environment variables: see the Worker logs, then set them with `wrangler secret put`.'
  }
}
