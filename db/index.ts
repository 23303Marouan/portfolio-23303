import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'

// La connexion ne s'ouvre qu'à la première requête : DATABASE_URL n'existe pas pendant le build Docker
export const db = drizzle({
  client: new Pool({ connectionString: process.env.DATABASE_URL }),
})
