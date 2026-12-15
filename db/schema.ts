import { pgTable, serial, text } from 'drizzle-orm/pg-core'

export const postsTable = pgTable('posts', {
  id: serial().primaryKey(),
  title: text().notNull(),
  content: text().notNull(),
})
