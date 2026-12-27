import { MetadataRoute } from 'next'
import { SITE_ORIGIN } from '@/lib/site'
import { ITEMS } from '@/lib/records'
import { ALL_EXTERNAL_CONTENT } from '@/lib/external-content'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  
  // Homepage
  const routes: MetadataRoute.Sitemap = [
    {
      url: SITE_ORIGIN,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
    }
  ]

  // About and Contact (the old category pages are now doors on the home page)
  ;['about', 'contact'].forEach(slug => {
    routes.push({
      url: `${SITE_ORIGIN}/${slug}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
    })
  })

  // Individual items (projects, papers, roles, etc.)
  ITEMS.forEach(item => {
    routes.push({
      url: `${SITE_ORIGIN}${item.href}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    })
  })

  // External content pages (articles/posts landing pages)
  routes.push({
    url: `${SITE_ORIGIN}/articles`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.7,
  })

  ALL_EXTERNAL_CONTENT.forEach(content => {
    routes.push({
      url: `${SITE_ORIGIN}/articles/${content.slug}`,
      lastModified: new Date(content.date),
      changeFrequency: 'monthly',
      priority: 0.6,
    })
  })

  return routes
}
