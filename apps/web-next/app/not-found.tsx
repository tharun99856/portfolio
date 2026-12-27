import type { Metadata } from 'next'
import Link from 'next/link'
import Wire from '@/components/space/Wire'
import { TRACKS } from '@/lib/tracks'

export const metadata: Metadata = {
  title: '404 - Page Not Found | Tharun Rathod',
  description: 'The page you are looking for does not exist. Explore Tharun Rathod\'s portfolio, projects, research, and more.',
  robots: {
    index: false,
    follow: true,
  },
}

export default function NotFound() {
  return (
    <main id="main" className="page">
      <header className="wrap page-head lost">
        <p className="eyebrow">Error 404</p>
        <h1 className="page-title"><Wire lens>Lost in space.</Wire></h1>
        <p className="page-intro">This page drifted off, or never existed. Try one of these instead.</p>
        <div className="keys" style={{ marginTop: 28 }}>
          <Link href="/" className="btn btn-primary">Home</Link>
          {TRACKS.map((t) => <Link key={t.slug} href={`/#${t.slug}`} className="btn">{t.name}</Link>)}
          <Link href="/articles" className="btn">Writing</Link>
        </div>
      </header>
    </main>
  )
}
