import { db } from '../../db/client'
import { users } from '../../db/schema'
import type { CreateUser, User } from './user.schema'

const columns = { id: users.id, email: users.email, name: users.name }

export const userRepository = {
  list(): Promise<User[]> {
    return db.select(columns).from(users)
  },
  async create(input: CreateUser): Promise<User> {
    const [user] = await db.insert(users).values(input).returning(columns)
    if (!user) throw new Error('Insert returned no row')
    return user
  },
}
