import type { Metadata } from 'next'
import Link from 'next/link'
import Wire from '@/components/crt/Wire'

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
      <div className="wrap" style={{ minHeight: '70vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
        <h1 className="emboss" style={{ fontSize: '4rem', marginBottom: '1rem' }}>
          <Wire lens>404</Wire>
        </h1>
        <p style={{ fontSize: '1.5rem', marginBottom: '2rem', opacity: 0.8 }}>
          Page not found. The URL might be incorrect or the page may have moved.
        </p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link href="/" className="key amber">
            Go Home
          </Link>
          <Link href="/about" className="key">
            About
          </Link>
          <Link href="/flagship" className="key">
            Projects
          </Link>
          <Link href="/research" className="key">
            Research
          </Link>
          <Link href="/articles" className="key">
            Articles
          </Link>
        </div>
      </div>
    </main>
  )
}
