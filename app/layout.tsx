import type { Metadata } from 'next'
import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'
import Snow from '@/components/Snow'
import './globals.css'

export const metadata: Metadata = {
  title: 'Portfolio-23303',
  description: 'Site personnel et blog de Marouan Jaghou',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="fr" className="dark h-full">
      <body className="flex min-h-full flex-col">
        <Snow />
        <Navbar />
        <main className="relative z-10 mx-auto w-full max-w-5xl flex-1 px-4 py-10">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
