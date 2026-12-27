import type { Metadata } from 'next'
import { CONTACT, NAV_CONTACT_LINKS } from '@/lib/content'
import { LINKS, RESUMES } from '@/lib/portfolio-data'
import { Crumbs, StepNav } from '@/components/space/Parts'
import Wire from '@/components/space/Wire'

export const metadata: Metadata = {
  title: 'Contact Tharun Rathod | Product Engineer & AI Researcher',
  description: 'Get in touch with Tharun Rathod for full-time roles, internships, freelance projects, AI research collaborations, or product development opportunities. Available for software engineering, AI/ML, and product management positions.',
  keywords: [
    'Contact Tharun Rathod',
    'Contact Tarun Rathod',
    'Tharun Rathod email',
    'Tarun Rathod email',
    'Hire Tharun Rathod',
    'Hire Tarun Rathod',
    'Tharun Rathod available',
    'Tarun Rathod available',
    'Product Engineer hire',
    'AI Researcher contact',
    'Full Stack Developer hire',
    'Tharun Rathod opportunities',
    'Tarun Rathod opportunities'
  ],
  openGraph: {
    title: 'Contact Tharun Rathod | Product Engineer & AI Researcher',
    description: CONTACT.lead,
    url: '/contact',
  },
  alternates: { canonical: '/contact' }
}

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as React.CSSProperties

export default function Contact() {
  const social = NAV_CONTACT_LINKS.filter((l) => l.href.startsWith('http'))
  return (
    <main id="main" className="page">
      <header className="wrap page-head">
        <Crumbs trail={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />
        <h1 className="page-title" data-reveal style={{ marginTop: 26 }}><Wire lens>{CONTACT.heading}</Wire></h1>
        <p className="page-intro" data-reveal style={delay(120)}>{CONTACT.lead}</p>
      </header>

      <section className="wrap">
        <a className="email" href={`mailto:${CONTACT.email}`} data-reveal>{CONTACT.email}</a>
        <p className="page-intro" data-reveal style={{ marginTop: 18 }}>{CONTACT.locations}</p>

        <h2 className="block-title" data-reveal style={{ marginTop: 64 }}>{CONTACT.resumeHeading}</h2>
        <div className="resumes">
          {RESUMES.map((r, i) => (
            <a key={r.href} className="resume" href={r.href} target="_blank" rel="noopener noreferrer" data-reveal style={delay(i * 80)}>
              <b>{r.type}</b><span>{r.description}</span><small>PDF ↗</small>
            </a>
          ))}
        </div>

        <h2 className="block-title" data-reveal style={{ marginTop: 64 }}>{CONTACT.directLabel}</h2>
        <div className="keys" data-reveal>
          {social.map((s) => <a key={s.href} className="btn" href={s.href} target="_blank" rel="noopener noreferrer">{s.label} <span aria-hidden="true">↗</span></a>)}
          <a className="btn" href={LINKS.zenodo} target="_blank" rel="noopener noreferrer">Zenodo <span aria-hidden="true">↗</span></a>
        </div>

        <figure className="frame strip" data-reveal>
          <img src={CONTACT.footerImage} alt="A browser tab strip with dozens of open tabs" loading="lazy" decoding="async" />
        </figure>
      </section>

      <div className="wrap">
        <StepNav prev={{ href: '/about', title: 'About' }} next={{ href: '/', title: 'Home' }} />
      </div>
    </main>
  )
}
