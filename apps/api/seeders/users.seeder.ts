import { db } from '../src/db/client'
import { users } from '../src/db/schema'

const rows = [
  { email: 'ada@example.com', name: 'Ada Lovelace' },
  { email: 'alan@example.com', name: 'Alan Turing' },
]

export async function seedUsers() {
  await db.insert(users).values(rows).onConflictDoNothing()
  console.log(`Seeded ${rows.length} users`)
}
