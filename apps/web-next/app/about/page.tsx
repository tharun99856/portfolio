import type { Metadata } from 'next'
import { ABOUT, CERTIFICATES, EDUCATION, SKILL_GROUPS } from '@/lib/content'
import { DOMAINS } from '@/lib/portfolio-data'
import DitherImage from '@/components/crt/DitherImage'
import { Bezel, Crumbs, StepNav, Tags, href } from '@/components/crt/Parts'
import Wire from '@/components/crt/Wire'

export const metadata: Metadata = {
  title: 'About Tharun Rathod | Product Engineer & AI Researcher at IIT Roorkee',
  description: 'Solo founder building products from 0→1. Ships production systems end-to-end - product vision, technical architecture, user acquisition. Built Edcore (220+ users), published 5 research papers, and shipped 10+ production systems.',
  keywords: [
    'Tharun Rathod about',
    'Tarun Rathod about',
    'Tharun Rathod bio',
    'Tarun Rathod bio',
    'Tharun Rathod IIT Roorkee',
    'Tarun Rathod IIT Roorkee',
    'Tharun Rathod education',
    'Tarun Rathod education',
    'Tharun Rathod skills',
    'Tarun Rathod skills',
    'Product Engineer India',
    'AI Researcher IIT Roorkee',
    'Full Stack Developer',
    'Edcore founder',
    'Tharun R',
    'Tarun R'
  ],
  openGraph: {
    title: 'About Tharun Rathod | Product Engineer & AI Researcher',
    description: ABOUT.lead,
    url: '/about',
    images: ['/tharun-rathod-portrait.jpeg']
  },
  alternates: { canonical: '/about' }
}

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as React.CSSProperties

export default function About() {
  return (
    <main id="main" className="page">
      <header className="wrap page-head">
        <Crumbs trail={[{ label: 'Map', href: '/' }, { label: 'About' }]} />
        <h1 className="emboss page-title" data-reveal><Wire lens>About</Wire></h1>
      </header>

      <section className="wrap about">
        <div data-reveal>
          <Bezel>
            <DitherImage src="/tharun-rathod-portrait.jpeg" alt="Tharun Rathod, product engineer and AI researcher at IIT Roorkee" sample={300} palette={['#02080a', '#0d3f4a', '#2fa7bb', '#c6f6ff']} />
          </Bezel>
        </div>
        <div>
          <p className="about-lead" data-reveal>{ABOUT.lead}</p>
          <p className="about-body" data-reveal style={delay(120)}>{ABOUT.body}</p>
          <p className="about-body" data-reveal style={delay(150)}>{ABOUT.pitching}</p>
          <div data-reveal style={delay(180)}><Tags items={DOMAINS} label="Domains" /></div>
        </div>
      </section>

      <section className="wrap sub-sec" aria-labelledby="edu-h">
        <h2 id="edu-h" className="emboss-sm" data-reveal><Wire lens>Education</Wire></h2>
        <div className="edu">
          {EDUCATION.map((e, i) => (
            <article key={e.title} className="glass" data-reveal style={delay(i * 120)}>
              <img src={href(e.image)} alt="" loading="lazy" decoding="async" />
              <div>
                <p className="label-vt">{e.period}</p>
                <h3 className="emboss-sm"><Wire lens>{e.title}</Wire></h3>
                <p className="school">{e.school}</p>
                <p>{e.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap sub-sec" id="certificates" aria-labelledby="cert-h">
        <h2 id="cert-h" className="emboss-sm" data-reveal><Wire lens>Certificates</Wire></h2>
        <div className="edu">
          {CERTIFICATES.map((c, i) => (
            <article key={c.title} className="glass cert" data-reveal style={delay(i * 120)}>
              <a href={href(c.href)} target="_blank" rel="noopener noreferrer" aria-label={`${c.title} certificate from ${c.issuer}, full size`}>
                <img src={href(c.image)} alt={`${c.title} certificate of completion from ${c.issuer}`} loading="lazy" decoding="async" />
              </a>
              <div>
                <p className="label-vt">{c.date}</p>
                <h3 className="emboss-sm"><Wire lens>{c.title}</Wire></h3>
                <p className="school">{c.issuer}</p>
                <p>{c.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap sub-sec" aria-labelledby="skills-h">
        <h2 id="skills-h" className="emboss-sm" data-reveal><Wire lens>Skills</Wire></h2>
        <dl className="skills">
          {SKILL_GROUPS.map((g) => <div key={g.label} data-reveal><dt>{g.label}</dt><dd>{g.items.join(' · ')}</dd></div>)}
        </dl>
      </section>

      <div className="wrap">
        <StepNav prev={{ href: '/experience', title: 'Experience' }} next={{ href: '/contact', title: 'Contact' }} />
      </div>
    </main>
  )
}
