import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import Button from '@/components/Button'
import Field from '@/components/Field'
import { editPost, getPost } from '@/lib/blog'

type EditPostPageProps = {
  params: Promise<{ id: string }>
}

async function EditPostForm(props: EditPostPageProps) {
  const id = Number((await props.params).id)
  if (!Number.isInteger(id)) notFound()
  const post = await getPost(id)
  if (!post) notFound()

  return (
    <form
      action={editPost}
      className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white/70 p-6 backdrop-blur-md dark:border-white/10 dark:bg-white/5"
    >
      <input type="hidden" name="id" value={post.id} />
      <Field label="Titre" name="title" defaultValue={post.title} required />
      <label className="flex flex-col gap-2 font-medium">
        Contenu
        <textarea
          name="content"
          rows={10}
          defaultValue={post.content}
          required
          className="rounded-xl border border-slate-300 bg-white/80 px-3 py-2 font-normal outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 dark:border-white/15 dark:bg-white/5"
        />
      </label>
      <Button className="self-end">Enregistrer</Button>
    </form>
  )
}

export default function EditPostPage(props: EditPostPageProps) {
  return (
    <section className="mx-auto flex w-full max-w-2xl flex-col gap-6">
      <h1 className="text-3xl font-bold tracking-tight">Modifier l’article</h1>
      <Suspense fallback={<p>Chargement…</p>}>
        <EditPostForm params={props.params} />
      </Suspense>
    </section>
  )
}
