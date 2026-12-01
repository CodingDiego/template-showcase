import { createEnv } from '@t3-oss/env-core'
import { z } from 'zod'

// Validated on import. Set SKIP_ENV_VALIDATION=1 for builds that run without secrets (CI, Docker).
export const env = createEnv({
  server: {
    DATABASE_URL: z.string().min(1),
  },
  runtimeEnv: process.env,
  emptyStringAsUndefined: true,
  skipValidation: !!process.env.SKIP_ENV_VALIDATION,
})
