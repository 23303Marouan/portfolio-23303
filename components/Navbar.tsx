import Link from 'next/link'

const liens = [
  { href: '/', texte: 'Accueil' },
  { href: '/blog', texte: 'Blog' },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/70 backdrop-blur-md dark:border-white/10 dark:bg-slate-950/60">
      <nav className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          Marouan Jaghou
        </Link>
        <ul className="flex gap-1 sm:gap-2">
          {liens.map((lien) => (
            <li key={lien.href}>
              <Link
                href={lien.href}
                className="rounded-xl px-3 py-1.5 text-sm transition hover:bg-slate-200 dark:hover:bg-white/10"
              >
                {lien.texte}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
