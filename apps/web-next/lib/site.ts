// Single source for the production origin. VERCEL_PROJECT_PRODUCTION_URL is the
// production domain even on preview deploys, so canonicals never point at a preview URL.
const ENV_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '')

export const SITE_ORIGIN = (ENV_URL || 'https://portfolio-tharun-gray.vercel.app').replace(/\/+$/, '')

export const SITE_NAME = 'Tharun Rathod'

export const SITE_DESCRIPTION =
  'Tharun Rathod (also known as Tarun Rathod) is a product engineer and AI researcher at IIT Roorkee. Founder of EDcore (220+ users), published 5 AI research papers on LLM evaluation and behavioral AI. Built Rune compiler, IITR Nexus, SmartAsset, and 10+ production systems. Expert in Next.js, TypeScript, Python, React, AI/ML, and full-stack development. Open to founder’s office, product, AI research and software engineering roles, remote or in Bangalore or Hyderabad.'

export const canonical = (path: string) => `${SITE_ORIGIN}${path.startsWith('/') ? path : `/${path}`}`

export const PORTRAIT = {
  path: '/tharun-rathod-portrait.jpeg',
  alt: 'Tharun Rathod, product engineer and AI researcher at IIT Roorkee',
  width: 1440,
  height: 1440
}

export const HERO_SHOT = {
  path: '/tharun-rathod-hero.jpeg',
  alt: 'Tharun Rathod, founder of EDcore, photographed at IIT Roorkee',
  width: 1600,
  height: 900
}

export const OG_IMAGE = {
  path: '/tharun-rathod-og.jpg',
  alt: 'Tharun Rathod, product engineer and AI researcher at IIT Roorkee',
  width: 1200,
  height: 630
}

export const PERSON_ID = `${SITE_ORIGIN}/#person`

type Shot = { path: string; alt: string; width: number; height: number }

export const imageObject = (img: Shot) => ({
  '@type': 'ImageObject',
  url: canonical(img.path),
  contentUrl: canonical(img.path),
  caption: img.alt,
  creditText: SITE_NAME,
  creator: { '@id': PERSON_ID },
  width: img.width,
  height: img.height
})
