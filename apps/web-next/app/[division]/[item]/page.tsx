import { ViewTransition } from 'react'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { ITEMS, item as getItem } from '@/lib/records'
import { PERSON_ID, canonical } from '@/lib/site'
import { primaryTrack, trackItems, shortTitle } from '@/lib/tracks'
import { Crumbs, Gallery, Keys, Media, StepNav, Tags } from '@/components/space/Parts'
import WorkCard from '@/components/space/WorkCard'
import Plate from '@/components/space/Plate'
import Wire from '@/components/space/Wire'
import { FLY_IN, FLY_OUT } from '@/components/space/fly'

export function generateStaticParams() {
  return ITEMS.map((it) => ({ division: it.division, item: it.slug }))
}
export const dynamicParams = false

type Params = { params: Promise<{ division: string; item: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { division: d, item: s } = await params
  const it = getItem(d, s)
  if (!it) return {}
  const still = it.media?.type === 'image' ? it.media.src : it.media?.poster
  const media = still ? { url: encodeURI(still) } : null
  return {
    title: `${it.title} | Tharun Rathod`,
    description: it.sub,
    alternates: { canonical: `/${d}/${s}` },
    ...(media ? { openGraph: { images: [media] }, twitter: { card: 'summary_large_image', images: [media.url] } } : {})
  }
}

const paperSchema = (it: (typeof ITEMS)[number]) => {
  const doi = it.links.find((l) => /doi\.org|zenodo\.org/.test(l.href))
  return {
    '@context': 'https://schema.org',
    '@type': 'ScholarlyArticle',
    '@id': `${canonical(`/${it.division}/${it.slug}`)}#article`,
    mainEntityOfPage: canonical(`/${it.division}/${it.slug}`),
    headline: it.title,
    description: it.description,
    author: { '@id': PERSON_ID },
    publisher: { '@type': 'Organization', name: 'IIT Roorkee' },
    inLanguage: 'en',
    keywords: it.tags.join(', '),
    ...(it.meta.match(/(19|20)\d{2}/) ? { datePublished: it.meta.match(/(19|20)\d{2}/)[0] } : {}),
    ...(doi ? { sameAs: doi.href } : {})
  }
}

const sentences = (t: string) => t.split(/(?<=[.!?])\s+(?=[A-Z])/).filter(Boolean)
const delay = (ms: number) => ({ '--d': `${ms}ms` }) as React.CSSProperties

export default async function ItemPage({ params }: Params) {
  const { division: dSlug, item: iSlug } = await params
  const it = getItem(dSlug, iSlug)
  if (!it) notFound()

  const track = primaryTrack(it.href)
  const home = track ? { href: `/#${track.slug}`, title: track.name } : { href: '/', title: 'Home' }
  const siblings = track ? trackItems(track).map((c) => c.item) : []
  const i = siblings.findIndex((x) => x.href === it.href)
  const prev = i > 0 ? siblings[i - 1] : null
  const next = i >= 0 && i < siblings.length - 1 ? siblings[i + 1] : null
  const related = track ? trackItems(track).filter((c) => c.item.href !== it.href).slice(0, 3) : []

  // A build reads its engineering note first; a pitch or study tells what happened, then where it stands.
  const story = it.division === 'product-studies'
  const note = it.kind === 'work' && it.insight ? (
    <section className="note-block" data-reveal>
      <h2>{story ? 'Where it stands' : 'Engineering note'}</h2>
      <p>{it.insight}</p>
    </section>
  ) : null
  const details = it.kind === 'work' && it.highlights.length > 0 ? (
    <section className="note-block" data-reveal>
      <h2>{it.highlightsLabel || 'Details'}</h2>
      <ul className="bullets">{it.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
    </section>
  ) : null

  const label = it.kind === 'role' ? it.period : [it.period, it.outcome].filter(Boolean).join(' · ')
  const intro = it.kind === 'role' ? it.company : it.kind === 'paper' ? it.meta : it.sub

  return (
    // Arrives from a card with the warp; leaving back to the doors settles out.
    <ViewTransition enter={{ 'fly-in': 'warp-in', 'fly-out': 'warp-back', default: 'none' }} exit={{ 'fly-out': 'warp-away', 'fly-in': 'warp-out', default: 'none' }} default="none">
    <main id="main" className="page item" style={track ? ({ '--accent': track.accent } as React.CSSProperties) : undefined}>
      <header className="wrap page-head">
        <Crumbs trail={[{ label: 'Home', href: '/' }, ...(track ? [{ label: track.name, href: home.href, types: FLY_OUT }] : []), { label: shortTitle(it) }]} />
        {label && <p className="eyebrow accent" data-reveal style={{ marginTop: 26 }}>{label}</p>}
        <h1 className="page-title is-item" data-reveal><Wire lens>{it.title}</Wire></h1>
        <p className="page-intro" data-reveal style={delay(120)}>{intro}</p>
      </header>

      <article className="wrap detail">
        {it.kind === 'work' && (
          <div className="detail-grid">
            <div className="detail-media" data-reveal>
              {it.media ? <Media media={it.media} title={it.title} /> : <div className="frame plate-frame"><Plate id={it.href} /></div>}
            </div>
            <div className="detail-body">
              {it.apps && <p className="eyebrow" data-reveal>{it.apps}</p>}
              {it.credit && <p className="finding" data-reveal><b>Credit</b>{it.credit}</p>}
              {it.bullets.filter((b) => b !== it.sub).length > 0 && (
                <ul className="bullets" data-reveal>{it.bullets.filter((b) => b !== it.sub).map((b) => <li key={b}>{b}</li>)}</ul>
              )}
              {it.metrics.length > 0 && (
                <dl className="metrics" data-reveal>{it.metrics.map((m) => <div key={m.label}><dd>{m.value}</dd><span>{m.label}</span></div>)}</dl>
              )}
              {story ? <>{details}{note}</> : <>{note}{details}</>}
              {it.rows && (
                <section className="note-block" data-reveal>
                  <h2>The teardown</h2>
                  <table className="compare"><tbody>{it.rows.map((r) => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td></tr>)}</tbody></table>
                  {it.closing && <p style={{ marginTop: 14 }}>{it.closing}</p>}
                </section>
              )}
              {it.status && <p className="finding" data-reveal><b>Status</b>{it.status}</p>}
              <div data-reveal><Tags items={it.tags} /><Keys links={it.links} /></div>
            </div>
          </div>
        )}
        {it.kind === 'work' && <Gallery items={it.gallery} />}

        {it.kind === 'paper' && (
          <div className="detail-grid">
            <div className="detail-media" data-reveal><div className="frame plate-frame"><Plate id={it.href} /></div></div>
            <div className="detail-body">
              <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(paperSchema(it)) }} />
              <p className="lede-text" data-reveal>{it.description}</p>
              {it.finding && <p className="finding" data-reveal><b>Finding</b>{it.finding}</p>}
              <div data-reveal><Tags items={it.tags} label="Topics" /><Keys links={it.links} /></div>
            </div>
          </div>
        )}

        {it.kind === 'role' && (
          <div className="detail-grid">
            <div className="detail-media" data-reveal><div className="frame plate-frame"><Plate id={it.href} /></div></div>
            <div className="detail-body">
              <ul className="bullets big" data-reveal>{sentences(it.description).map((s) => <li key={s}>{s}</li>)}</ul>
              <div data-reveal><Tags items={it.tags} label="Skills" /></div>
            </div>
          </div>
        )}
      </article>

      {related.length > 0 && track && (
        <section className="wrap related" aria-labelledby="rel-h">
          <p className="eyebrow accent" data-reveal>{track.name}</p>
          <h2 id="rel-h" className="block-title" data-reveal style={{ marginTop: 10 }}>More from this track</h2>
          <div className="cards" data-reveal style={delay(120)}>
            {related.map(({ item: r, title, blurb }) => (
              <WorkCard
                key={r.href}
                href={r.href}
                title={title}
                blurb={blurb}
                media={r.media ? { type: r.media.type, src: r.media.src, poster: r.media.poster, fit: r.media.fit } : null}
                plate={<Plate id={r.href} />}
              />
            ))}
          </div>
        </section>
      )}

      <div className="wrap">
        <StepNav
          prev={prev ? { href: prev.href, title: shortTitle(prev), types: FLY_IN } : { href: home.href, title: `Back to ${home.title}`, types: FLY_OUT }}
          next={next ? { href: next.href, title: shortTitle(next), types: FLY_IN } : { href: home.href, title: `Back to ${home.title}`, types: FLY_OUT }}
        />
      </div>
    </main>
    </ViewTransition>
  )
}
