import { ViewTransition } from 'react'
import type { Metadata } from 'next'
import { HERO } from '@/lib/content'
import { HOME, TRACKS } from '@/lib/tracks'
import { LINKS } from '@/lib/portfolio-data'
import { CONTACT } from '@/lib/content'
import Doors from '@/components/space/Doors'
import TrackPanel from '@/components/space/TrackPanel'
import Wire from '@/components/space/Wire'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    url: '/',
    title: 'Tharun Rathod: Product Engineer & AI Researcher at IIT Roorkee',
    description: 'Founder of Edcore. Founder’s office, product, AI research and engineering work: pitches, teardowns, five research papers and 10+ shipped systems.',
    images: ['/tharun-rathod-og.jpg']
  }
}

const d = (ms: number) => ({ '--d': `${ms}ms` }) as React.CSSProperties

export default function Home() {
  return (
    // Opening a card warps through this page into the project; coming back settles out of it.
    <ViewTransition exit={{ 'fly-in': 'warp-out', default: 'none' }} enter={{ 'fly-out': 'warp-back', default: 'none' }} default="none">
      <main id="main" className="home">
        <section className="wrap intro" aria-labelledby="who">
          <div className="intro-text">
            <p className="eyebrow" data-reveal>{HOME.eyebrow}</p>
            <h1 id="who" className="name" data-reveal style={d(80)}><Wire lens>{HERO.name}</Wire></h1>
            <p className="lede" data-reveal style={d(160)}>{HOME.lede}</p>
            <p className="otw" data-reveal style={d(200)}><i aria-hidden="true" />{HOME.availability}</p>
            <div className="background" data-reveal style={d(240)}>
              {HOME.background.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
            <dl className="facts" data-reveal style={d(320)}>
              {HOME.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
            </dl>
            <div className="keys" data-reveal style={d(380)}>
              <a className="btn btn-primary" href={`mailto:${CONTACT.email}`}>Email me</a>
              <a className="btn" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <figure className="portrait" data-reveal style={d(200)}>
            <img src="/tharun-rathod-portrait.jpeg" alt="Tharun Rathod, founder of Edcore, outside a heritage building at IIT Roorkee" width={1440} height={1440} fetchPriority="high" />
          </figure>
        </section>

        <section className="tracks" aria-labelledby="pick">
          <div className="wrap">
            <h2 id="pick" className="pick" data-reveal>{HOME.prompt}</h2>
          </div>
          <Doors tracks={TRACKS.map(({ slug, name, accent, teaser }) => ({ slug, name, accent, teaser }))} />
          <div className="wrap panels">
            {TRACKS.map((t) => <TrackPanel key={t.slug} track={t} />)}
          </div>
        </section>
      </main>
    </ViewTransition>
  )
}
