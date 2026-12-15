'use server'

import { db } from '@/db'
import { postsTable } from '@/db/schema'
import { desc, eq } from 'drizzle-orm'

export async function getPosts() {
  return await db.select().from(postsTable).orderBy(desc(postsTable.id))
}

export async function getPost(id: number) {
  const posts = await db.select().from(postsTable).where(eq(postsTable.id, id))
  return posts[0]
}
