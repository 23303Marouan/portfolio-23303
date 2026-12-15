'use server'

import { db } from '@/db'
import { postsTable } from '@/db/schema'
import { desc, eq } from 'drizzle-orm'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'

// Toujours valider les données qui viennent d'un formulaire (slide 03)
function readPostForm(form: FormData) {
  const title = String(form.get('title') ?? '').trim()
  const content = String(form.get('content') ?? '').trim()
  if (!title || !content) {
    throw new Error('Le titre et le contenu sont obligatoires.')
  }
  return { title, content }
}

export async function getPosts() {
  return await db.select().from(postsTable).orderBy(desc(postsTable.id))
}

export async function getPost(id: number) {
  const posts = await db.select().from(postsTable).where(eq(postsTable.id, id))
  return posts[0]
}

export async function createPost(form: FormData) {
  await db.insert(postsTable).values(readPostForm(form))
  redirect('/blog')
}

export async function editPost(form: FormData) {
  const id = Number(form.get('id'))
  await db
    .update(postsTable)
    .set(readPostForm(form))
    .where(eq(postsTable.id, id))
  redirect(`/blog/${id}`)
}

export async function deletePost(id: number) {
  await db.delete(postsTable).where(eq(postsTable.id, id))
  redirect((await headers()).get('referer') ?? '/blog')
}
