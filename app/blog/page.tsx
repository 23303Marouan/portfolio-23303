import { Suspense } from 'react'
import Link from 'next/link'
import { connection } from 'next/server'
import Button from '@/components/Button'
import { deletePost, getPosts } from '@/lib/blog'

async function PostList() {
  await connection()
  const posts = await getPosts()

  if (posts.length === 0) {
    return (
      <p className="text-slate-600 dark:text-slate-300">
        Aucun article pour le moment.
      </p>
    )
  }

  return (
    <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <li
          key={post.id}
          className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white/70 p-5 backdrop-blur-md dark:border-white/10 dark:bg-white/5"
        >
          <h2 className="text-lg font-semibold">
            <Link
              href={`/blog/${post.id}`}
              className="hover:text-indigo-600 dark:hover:text-indigo-400"
            >
              {post.title}
            </Link>
          </h2>
          <p className="line-clamp-3 flex-1 text-sm text-slate-600 dark:text-slate-300">
            {post.content}
          </p>
          <div className="flex items-center justify-between gap-2">
            <Link
              href={`/blog/${post.id}`}
              className="text-sm font-medium text-indigo-600 dark:text-indigo-400"
            >
              Lire la suite →
            </Link>
            <form action={deletePost.bind(null, post.id)}>
              <Button variant="danger">Supprimer</Button>
            </form>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default function BlogPage() {
  return (
    <section className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Blog</h1>
        <Link
          href="/blog/new"
          className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500"
        >
          Nouvel article
        </Link>
      </div>
      <Suspense fallback={<p>Chargement…</p>}>
        <PostList />
      </Suspense>
    </section>
  )
}
