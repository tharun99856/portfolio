import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE_ORIGIN } from '@/lib/site'
import { EXTERNAL_CONTENT_META, CONTENT_BY_TYPE } from '@/lib/external-content'
import Wire from '@/components/crt/Wire'

export const metadata: Metadata = {
  title: EXTERNAL_CONTENT_META.title,
  description: EXTERNAL_CONTENT_META.description,
  keywords: EXTERNAL_CONTENT_META.keywords,
  alternates: { canonical: '/articles' },
  openGraph: {
    type: 'website',
    url: `${SITE_ORIGIN}/articles`,
    title: EXTERNAL_CONTENT_META.title,
    description: EXTERNAL_CONTENT_META.description,
  }
}

const formatDate = (dateStr: string) => {
  const date = new Date(dateStr)
  return new Intl.DateTimeFormat('en-IN', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  }).format(date)
}

export default function ArticlesPage() {
  const { linkedin, youtube, medium } = CONTENT_BY_TYPE

  return (
    <main id="main" className="page-simple">
      <div className="wrap">
        <header className="page-header">
          <p className="kicker">Articles & Posts</p>
          <h1 className="emboss" data-reveal>
            <Wire lens>Published Writing</Wire>
          </h1>
          <p className="lead" data-reveal>
            Product analysis, AI research, startup building, and technical deep-dives. 
            Published across LinkedIn, Medium, and YouTube.
          </p>
        </header>

        {linkedin.length > 0 && (
          <section className="content-section" data-reveal>
            <h2 className="section-title">LinkedIn Posts</h2>
            <p className="section-intro">
              Product teardowns, behavioral economics, AI research findings, and building Edcore in public.
            </p>
            <div className="articles-grid">
              {linkedin.map((post) => (
                <article key={post.slug} className="article-card">
                  <div className="article-meta">
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                    {post.relatedWork && (
                      <span className="related-badge">
                        <Link href={post.relatedWork}>Related project →</Link>
                      </span>
                    )}
                  </div>
                  <h3 className="article-title">
                    <Link href={`/articles/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="article-excerpt">{post.excerpt}</p>
                  <div className="article-tags">
                    {post.tags.slice(0, 3).map(tag => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                  <div className="article-actions">
                    <Link href={`/articles/${post.slug}`} className="btn-secondary">
                      Read summary
                    </Link>
                    <a 
                      href={post.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn-primary"
                    >
                      View on LinkedIn ↗
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {youtube.length > 0 && (
          <section className="content-section" data-reveal>
            <h2 className="section-title">Videos & Demos</h2>
            <div className="articles-grid">
              {youtube.map((video) => (
                <article key={video.slug} className="article-card">
                  <div className="article-meta">
                    <time dateTime={video.date}>{formatDate(video.date)}</time>
                  </div>
                  <h3 className="article-title">
                    <a href={video.url} target="_blank" rel="noopener noreferrer">
                      {video.title}
                    </a>
                  </h3>
                  <p className="article-excerpt">{video.description}</p>
                  <div className="article-tags">
                    {video.tags.slice(0, 3).map(tag => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {medium.length > 0 && (
          <section className="content-section" data-reveal>
            <h2 className="section-title">Technical Articles</h2>
            <div className="articles-grid">
              {medium.map((article) => (
                <article key={article.slug} className="article-card">
                  <div className="article-meta">
                    <time dateTime={article.date}>{formatDate(article.date)}</time>
                  </div>
                  <h3 className="article-title">
                    <a href={article.url} target="_blank" rel="noopener noreferrer">
                      {article.title}
                    </a>
                  </h3>
                  <p className="article-excerpt">{article.description}</p>
                  <div className="article-tags">
                    {article.tags.slice(0, 3).map(tag => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        <section className="cta-section" data-reveal>
          <h2>Looking for more?</h2>
          <p>
            Check out my <Link href="/research">research papers</Link>, <Link href="/product-studies">product studies</Link>, 
            or <Link href="/flagship">flagship projects</Link>. For professional updates, follow me on{' '}
            <a href="https://www.linkedin.com/in/tharun-rathod" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>.
          </p>
        </section>
      </div>
    </main>
  )
}
