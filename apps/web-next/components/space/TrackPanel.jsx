import Link from 'next/link';
import { trackItems, trackRoles } from '@/lib/tracks';
import WorkCard from './WorkCard';
import Plate from './Plate';
import Wire from './Wire';
import { href } from './Parts';
import { FLY_IN } from './fly';

const kickerOf = (it) => {
  if (it.kind === 'paper') return it.sub.split(' · ').filter((s) => /20\d\d|author|Zenodo/i.test(s)).join(' · ');
  if (it.outcome || it.period) return [it.period, it.outcome].filter(Boolean).join(' · ');
  if (it.division === 'product-studies') return 'Product study';
  return it.tags.slice(0, 2).join(' · ');
};

// One audience's view: who Tharun is for them, the proof, the roles, the résumé.
// Server-rendered for every track so search engines read all four; CSS shows the open one.
export default function TrackPanel({ track }) {
  const cards = trackItems(track);
  const roles = trackRoles(track);
  return (
    <section id={track.slug} className="track-panel" data-track={track.slug} role="tabpanel" aria-labelledby={`door-${track.slug}`} style={{ '--accent': track.accent }}>
      <header className="track-head">
        <p className="eyebrow accent">{track.name}</p>
        <h2 className="track-title"><Wire lens>{track.headline}</Wire></h2>
        <p className="track-pitch">{track.pitch}</p>
        <div className="keys">
          <a className="btn btn-primary" href={href(track.resume.href)} target="_blank" rel="noopener noreferrer">{track.resume.label} <span aria-hidden="true">↗</span></a>
          <Link className="btn" href="/contact">Get in touch</Link>
        </div>
      </header>

      <div className="cards">
        {cards.map(({ item, title, blurb }) => (
          <WorkCard
            key={item.href}
            href={item.href}
            title={title}
            blurb={blurb}
            kicker={kickerOf(item)}
            media={item.media ? { type: item.media.type, src: item.media.src, poster: item.media.poster, fit: item.media.fit } : null}
            plate={<Plate id={item.href} />}
          />
        ))}
      </div>

      <div className="track-foot">
        <div className="roles">
          <p className="eyebrow">Experience</p>
          <ol>
            {roles.map(({ item, line }) => (
              <li key={item.href}>
                <Link href={item.href} transitionTypes={FLY_IN}>
                  <span className="role-when">{item.period}</span>
                  <span className="role-what"><b>{item.title}</b> · {item.company.replace(/ \(Startup\)$/, '')}</span>
                  <span className="role-line">{line}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
        {track.certificate && (
          <a className="cert-chip" href={href(track.certificate.href)} target="_blank" rel="noopener noreferrer">
            <img src={href(track.certificate.image)} alt="" loading="lazy" decoding="async" />
            <span><small>Certificate · {track.certificate.date}</small><b>{track.certificate.title}</b><span>{track.certificate.issuer}</span></span>
          </a>
        )}
      </div>
    </section>
  );
}
