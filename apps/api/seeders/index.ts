import 'dotenv/config'
import { seedUsers } from './users.seeder'

await seedUsers()
process.exit(0)
