import { userRepository } from './user.repository'
import type { CreateUser } from './user.schema'

// Business rules live here; the repository only talks to storage.
export const userService = {
  list: () => userRepository.list(),
  create: (input: CreateUser) => userRepository.create({ ...input, email: input.email.toLowerCase() }),
}
