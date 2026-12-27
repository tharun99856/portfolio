import Link from 'next/link';
import { CONTACT } from '@/lib/content';

// Slim top bar: the name takes you home (and closes any open door), plus the few
// pages that sit outside the tracks.
export default function Header() {
  return (
    <header className="site-head">
      <div className="wrap site-head-in">
        <Link href="/" className="brand" aria-label="Tharun Rathod, home">
          <span className="brand-mark" aria-hidden="true" />
          Tharun Rathod
        </Link>
        <nav aria-label="Site">
          <Link href="/about">About</Link>
          <Link href="/articles">Writing</Link>
          <Link href="/contact">Contact</Link>
          <a className="head-mail" href={`mailto:${CONTACT.email}`}>Email me</a>
        </nav>
      </div>
    </header>
  );
}
