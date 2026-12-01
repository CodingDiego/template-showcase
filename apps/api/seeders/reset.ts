import 'dotenv/config'
import { db } from '../src/db/client'
import { users } from '../src/db/schema'
import { seedUsers } from './users.seeder'

// Wipes the seeded tables and seeds them again. Never point this at production.
if (process.env.NODE_ENV === 'production') throw new Error('Refusing to reset a production database')

await db.delete(users)
await seedUsers()
process.exit(0)
