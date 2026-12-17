import { Suspense } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPost } from '@/lib/blog'

type BlogPostPageProps = {
  params: Promise<{ id: string }>
}

async function BlogPost(props: BlogPostPageProps) {
  const id = Number((await props.params).id)
  if (!Number.isInteger(id)) notFound()
  const post = await getPost(id)
  if (!post) notFound()

  return (
    <article className="flex flex-col gap-6 rounded-2xl border border-slate-200 bg-white/70 p-6 backdrop-blur-md md:p-10 dark:border-white/10 dark:bg-white/5">
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
        {post.title}
      </h1>
      <p className="leading-relaxed whitespace-pre-line text-slate-700 dark:text-slate-200">
        {post.content}
      </p>
      <div className="flex gap-4 text-sm font-medium">
        <Link href="/blog" className="hover:underline">
          ← Retour au blog
        </Link>
        <Link
          href={`/blog/edit/${post.id}`}
          className="text-indigo-600 hover:underline dark:text-indigo-400"
        >
          Modifier
        </Link>
      </div>
    </article>
  )
}

export default function BlogPostPage(props: BlogPostPageProps) {
  return (
    <Suspense fallback={<p>Chargement…</p>}>
      <BlogPost params={props.params} />
    </Suspense>
  )
}
