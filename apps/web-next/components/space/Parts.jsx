import Link from 'next/link';
import Video from './Video';
import { SITE_ORIGIN } from '@/lib/site';

const isExt = (h) => /^(https?:|mailto:)/.test(h);
export const href = (h) => (isExt(h) || h.includes('%') ? h : encodeURI(h));

/** A row of link buttons; the first is the primary one. */
export function Keys({ links }) {
  if (!links?.length) return null;
  return (
    <div className="keys">
      {links.map((l, i) => (
        <a key={l.href} className={`btn${i === 0 ? ' btn-primary' : ''}`} href={href(l.href)}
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

// Screenshots keep their own shape (or are letterboxed) instead of being cropped.
const shape = (m) => (m.ratio ? { aspectRatio: m.ratio, ...(m.fit ? { objectFit: m.fit } : {}) } : undefined);

export function Media({ media, title }) {
  if (!media) return null;
  return (
    <div className="frame">
      {media.type === 'video'
        ? <Video src={media.src} title={title} poster={media.poster} ratio={media.ratio} />
        : <img src={href(media.src)} alt={`${title} screenshot`} style={shape(media)} loading="lazy" decoding="async" />}
    </div>
  );
}

export function Gallery({ items }) {
  if (!items?.length) return null;
  return (
    <div className="gallery">
      {items.map((g) => (
        <figure key={g.src} data-reveal>
          <div className="frame"><img src={href(g.src)} alt={g.alt} style={shape(g)} loading="lazy" decoding="async" /></div>
          <figcaption>{g.alt}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function Crumbs({ trail }) {
  const crumbs = trail.map((t, i) => ({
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
      {prev ? <Link href={prev.href} transitionTypes={prev.types} className="step"><small>← Previous</small><b>{prev.title}</b></Link> : <span />}
      {next ? <Link href={next.href} transitionTypes={next.types} className="step is-next"><small>Next →</small><b>{next.title}</b></Link> : <span />}
    </nav>
  );
}
