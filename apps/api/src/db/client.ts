import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import { env } from '../env'
import * as schema from './schema'

// postgres.js connects lazily, on the first query.
export const db = drizzle(postgres(env.DATABASE_URL ?? ''), { schema })
