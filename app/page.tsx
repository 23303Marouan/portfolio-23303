import Link from 'next/link'

export default function Page() {
  return (
    <section className="flex flex-col items-start gap-6 py-10 md:py-20">
      <p className="text-sm font-medium tracking-widest text-indigo-600 uppercase dark:text-indigo-400">
        Étudiant à l’ECAM
      </p>
      <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
        Bonjour, je suis Marouan Jaghou
      </h1>
      <p className="max-w-2xl text-lg text-slate-600 dark:text-slate-300">
        Bienvenue sur mon site personnel. J’y partage dans mon blog ce que
        j’apprends en développement web.
      </p>
      <Link
        href="/blog"
        className="rounded-xl bg-indigo-600 px-5 py-2.5 font-semibold text-white transition hover:bg-indigo-500"
      >
        Lire le blog
      </Link>
    </section>
  )
}
