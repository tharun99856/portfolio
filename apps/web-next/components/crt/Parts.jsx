import Link from 'next/link';
import TubeVideo from './TubeVideo';
import { SITE_ORIGIN } from '@/lib/site';

const isExt = (h) => /^(https?:|mailto:)/.test(h);
export const href = (h) => (isExt(h) || h.includes('%') ? h : encodeURI(h));

export function Keys({ links, first = 'amber' }) {
  if (!links?.length) return null;
  return (
    <div className="links">
      {links.map((l, i) => (
        <a key={l.href} className={`key${i === 0 && first ? ` ${first}` : ''}`} href={href(l.href)}
          target={isExt(l.href) || l.href.endsWith('.pdf') ? '_blank' : undefined} rel="noopener noreferrer">
          {l.label} <span aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  );
}

export function Tags({ items, label = 'Technologies' }) {
  if (!items?.length) return null;
  return <ul className="tags" aria-label={label}>{items.map((t) => <li key={t}>{t}</li>)}</ul>;
}

export function Bezel({ children, className = '' }) {
  return (
    <div className={`monitor ${className}`}>
      {children}
      <div className="monitor-foot" aria-hidden="true">
        <span className="monitor-grille"><i /><i /><i /><i /></span>
        <span className="led" />
      </div>
    </div>
  );
}

// Screenshots keep their own shape (or are letterboxed) instead of being cropped to the tube.
const shape = (m) => (m.ratio ? { aspectRatio: m.ratio, ...(m.fit ? { objectFit: m.fit } : {}) } : undefined);

export function Media({ media, title }) {
  if (!media) return null;
  return (
    <Bezel>
      {media.type === 'video'
        ? <TubeVideo src={media.src} title={title} poster={media.poster} ratio={media.ratio} />
        : <div className="tube"><img src={href(media.src)} alt={`${title} screenshot`} style={shape(media)} loading="lazy" decoding="async" /></div>}
    </Bezel>
  );
}

export function Gallery({ items }) {
  if (!items?.length) return null;
  return (
    <div className="gallery">
      {items.map((g) => (
        <figure key={g.src} data-reveal>
          <Bezel><div className="tube"><img src={href(g.src)} alt={g.alt} style={shape(g)} loading="lazy" decoding="async" /></div></Bezel>
          <figcaption>{g.alt}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function Crumbs({ trail }) {
  const crumbs = trail
    .map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.label,
      ...(t.href ? { item: `${SITE_ORIGIN}${t.href}` } : {})
    }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs }) }}
      />
      <nav className="crumbs" aria-label="Breadcrumb" data-reveal>
        {trail.map((t, i) => (
          <span key={t.label}>
            {i > 0 && <span aria-hidden="true" className="crumb-sep">/</span>}
            {t.href ? <Link href={t.href} transitionTypes={t.types}>{t.label}</Link> : <span aria-current="page">{t.label}</span>}
          </span>
        ))}
      </nav>
    </>
  );
}

export function StepNav({ prev, next }) {
  return (
    <nav className="stepnav" aria-label="More">
      {prev ? <Link href={prev.href} transitionTypes={prev.types} className="glass"><small>← Previous</small><b>{prev.title}</b></Link> : <span />}
      {next ? <Link href={next.href} transitionTypes={next.types} className="glass is-next"><small>Next →</small><b>{next.title}</b></Link> : <span />}
    </nav>
  );
}
