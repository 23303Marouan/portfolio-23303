import Button from '@/components/Button'
import Field from '@/components/Field'
import { createPost } from '@/lib/blog'

export default function NewPostPage() {
  return (
    <section className="mx-auto flex w-full max-w-2xl flex-col gap-6">
      <h1 className="text-3xl font-bold tracking-tight">Nouvel article</h1>
      <form
        action={createPost}
        className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white/70 p-6 backdrop-blur-md dark:border-white/10 dark:bg-white/5"
      >
        <Field label="Titre" name="title" required />
        <label className="flex flex-col gap-2 font-medium">
          Contenu
          <textarea
            name="content"
            rows={10}
            required
            className="rounded-xl border border-slate-300 bg-white/80 px-3 py-2 font-normal outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 dark:border-white/15 dark:bg-white/5"
          />
        </label>
        <Button className="self-end">Publier</Button>
      </form>
    </section>
  )
}
