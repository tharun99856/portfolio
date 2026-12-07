import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SITE_ORIGIN } from '@/lib/site'
import { ALL_EXTERNAL_CONTENT } from '@/lib/external-content'
import Wire from '@/components/crt/Wire'

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return ALL_EXTERNAL_CONTENT.map((content) => ({
    slug: content.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const content = ALL_EXTERNAL_CONTENT.find(c => c.slug === slug)
  
  if (!content) {
    return {
      title: 'Article Not Found',
    }
  }

  return {
    title: `${content.title} - Tharun Rathod`,
    description: content.description,
    keywords: content.tags,
    alternates: { canonical: `/articles/${slug}` },
    openGraph: {
      type: 'article',
      url: `${SITE_ORIGIN}/articles/${slug}`,
      title: content.title,
      description: content.description,
      publishedTime: content.date,
      authors: ['Tharun Rathod'],
      tags: content.tags,
    }
  }
}

const formatDate = (dateStr: string) => {
  const date = new Date(dateStr)
  return new Intl.DateTimeFormat('en-IN', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  }).format(date)
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const content = ALL_EXTERNAL_CONTENT.find(c => c.slug === slug)

  if (!content) {
    notFound()
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: content.title,
    description: content.description,
    datePublished: content.date,
    author: {
      '@type': 'Person',
      name: 'Tharun Rathod',
      url: SITE_ORIGIN,
    },
    publisher: {
      '@type': 'Person',
      name: 'Tharun Rathod',
      url: SITE_ORIGIN,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_ORIGIN}/articles/${slug}`,
    },
    keywords: content.tags.join(', '),
  }

  return (
    <>
      <script 
        type="application/ld+json" 
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} 
      />
      
      <main id="main" className="page-article">
        <div className="wrap">
          <nav className="breadcrumb" data-reveal>
            <Link href="/">Home</Link> / <Link href="/articles">Articles</Link> / {content.title}
          </nav>

          <article>
            <header className="article-header">
              <div className="article-meta" data-reveal>
                <time dateTime={content.date}>{formatDate(content.date)}</time>
                <span className="separator">·</span>
                <span>Tharun Rathod</span>
              </div>
              
              <h1 className="emboss article-title" data-reveal>
                <Wire lens>{content.title}</Wire>
              </h1>
              
              <p className="lead article-description" data-reveal>
                {content.description}
              </p>

              <div className="article-tags" data-reveal>
                {content.tags.map(tag => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
            </header>

            <div className="article-content" data-reveal>
              <div className="content-block">
                <h2>Summary</h2>
                <p>{content.excerpt}</p>
                
                {content.relatedWork && (
                  <div className="related-work-callout">
                    <h3>Related Project</h3>
                    <p>
                      This post discusses work from{' '}
                      <Link href={content.relatedWork}>
                        {content.relatedWork.split('/').pop()?.replace(/-/g, ' ')}
                      </Link>
                      . Check out the full project page for technical details, source code, and live demos.
                    </p>
                  </div>
                )}
              </div>

              <div className="content-actions">
                <a 
                  href={content.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-primary btn-large"
                >
                  Read full post on LinkedIn ↗
                </a>
                
                {content.relatedWork && (
                  <Link href={content.relatedWork} className="btn-secondary btn-large">
                    View related project
                  </Link>
                )}
              </div>

              <div className="share-section">
                <h3>Share this article</h3>
                <div className="share-buttons">
                  <a 
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(SITE_ORIGIN + '/articles/' + slug)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="share-btn"
                  >
                    Share on LinkedIn
                  </a>
                  <a 
                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(SITE_ORIGIN + '/articles/' + slug)}&text=${encodeURIComponent(content.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="share-btn"
                  >
                    Share on Twitter
                  </a>
                </div>
              </div>
            </div>
          </article>

          <aside className="more-articles" data-reveal>
            <h2>More from Tharun Rathod</h2>
            <div className="related-links">
              <Link href="/articles" className="related-link">← All articles</Link>
              <Link href="/research" className="related-link">Research papers →</Link>
              <Link href="/product-studies" className="related-link">Product studies →</Link>
            </div>
          </aside>
        </div>
      </main>
    </>
  )
}
