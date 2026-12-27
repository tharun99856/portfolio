import Link from 'next/link';
import { CONTACT, NAV_CONTACT_LINKS } from '@/lib/content';
import { LINKS, RESUMES } from '@/lib/portfolio-data';

// Same on every page: a way to reach Tharun and every résumé.
export default function Footer() {
  const profiles = [...NAV_CONTACT_LINKS.filter((l) => l.href.startsWith('http')), { label: 'Zenodo', href: LINKS.zenodo }];
  return (
    <footer className="site-foot">
      <div className="wrap site-foot-in">
        <div className="foot-reach">
          <p className="eyebrow">Say hello</p>
          <a className="foot-mail" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <p className="foot-where">{CONTACT.locations}</p>
        </div>
        <div className="foot-cols">
          <div>
            <p className="eyebrow">Résumés</p>
            <ul>{RESUMES.map((r) => <li key={r.href}><a href={r.href} target="_blank" rel="noopener noreferrer">{r.type}</a></li>)}</ul>
          </div>
          <div>
            <p className="eyebrow">Elsewhere</p>
            <ul>{profiles.map((p) => <li key={p.href}><a href={p.href} target="_blank" rel="noopener noreferrer">{p.label}</a></li>)}</ul>
          </div>
          <div>
            <p className="eyebrow">Pages</p>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/articles">Writing</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="wrap foot-base"><span>{CONTACT.copyright}</span></div>
    </footer>
  );
}
