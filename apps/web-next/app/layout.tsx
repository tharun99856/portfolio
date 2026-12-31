import type { Metadata, Viewport } from 'next'
import '@fontsource/newsreader/latin-300.css'
import '@fontsource/newsreader/latin-300-italic.css'
import '@fontsource/newsreader/latin-400.css'
import '@fontsource/newsreader/latin-400-italic.css'
import '@fontsource/schibsted-grotesk/latin-400.css'
import '@fontsource/schibsted-grotesk/latin-500.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import 'lenis/dist/lenis.css'
import './globals.css'
import Sky from '@/components/space/Sky'
import SmoothScroll from '@/components/space/SmoothScroll'
import LiquidLens from '@/components/space/LiquidLens'
import Header from '@/components/space/Header'
import Footer from '@/components/space/Footer'
import { TRACKS } from '@/lib/tracks'
import { SITE_ORIGIN, SITE_NAME, SITE_DESCRIPTION, PORTRAIT, HERO_SHOT, OG_IMAGE, PERSON_ID, imageObject } from '@/lib/site'
import { CONTACT } from '@/lib/content'
import { LINKS } from '@/lib/portfolio-data'

const BRAND_TITLE = 'Tharun Rathod: Product Engineer & AI Researcher at IIT Roorkee'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: BRAND_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    'Tharun Rathod',
    'Tarun Rathod',
    'Tharun Rathod IIT Roorkee',
    'Tarun Rathod IIT Roorkee',
    'Tharun Rathod EDcore',
    'Tarun Rathod EDcore',
    'Tharun R',
    'Tarun R',
    'Tharunr05',
    'Tarunr05',
    'Product Engineer India',
    'AI Researcher IIT Roorkee',
    'EDcore founder',
    'Full Stack Developer India',
    'LLM Research India',
    'Next.js Developer',
    'IIT Roorkee student',
    'AI Engineer Hyderabad',
    'Product Manager Bangalore',
    'Founder\'s Office Bangalore',
    'Product Manager India',
    'Tharun Rathod portfolio',
    'Tarun Rathod portfolio',
    'Tharun Rathod research',
    'Tarun Rathod research',
    'Tharun Rathod IIT',
    'Tarun Rathod IIT',
    'AI evaluation research',
    'Behavioral AI research'
  ],
  authors: [{ name: SITE_NAME, url: SITE_ORIGIN }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'profile',
    url: SITE_ORIGIN,
    title: BRAND_TITLE,
    description: SITE_DESCRIPTION,
    images: [{ url: OG_IMAGE.path, width: OG_IMAGE.width, height: OG_IMAGE.height, alt: OG_IMAGE.alt }],
    siteName: SITE_NAME,
    locale: 'en_IN',
    firstName: 'Tharun',
    lastName: 'Rathod',
    username: 'tharunrathod'
  },
  twitter: {
    card: 'summary_large_image',
    title: BRAND_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE.path],
    creator: '@tharunr05'
  },
  alternates: {
    canonical: SITE_ORIGIN,
  },
  verification: {
    google: 'googledb53e87a2582feca',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#05070d'
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: SITE_NAME,
      alternateName: ['Tharun', 'Tarun', 'Tharun R', 'Tarun R', 'Tharun Rathod IIT', 'Tarun Rathod IIT', 'Tharunr05', 'Tharun Rathod EDcore', 'Tarun Rathod EDcore'],
      url: SITE_ORIGIN,
      image: [imageObject(PORTRAIT), imageObject(HERO_SHOT)],
      email: `mailto:${CONTACT.email}`,
      jobTitle: 'Product Engineer & AI Researcher',
      givenName: 'Tharun',
      familyName: 'Rathod',
      birthDate: '2005',
      gender: 'Male',
      nationality: { '@type': 'Country', name: 'India' },
      address: { '@type': 'PostalAddress', addressLocality: 'Roorkee', addressRegion: 'Uttarakhand', addressCountry: 'IN' },
      description: SITE_DESCRIPTION,
      alumniOf: {
        '@type': 'EducationalOrganization',
        name: 'Indian Institute of Technology Roorkee',
        sameAs: 'https://en.wikipedia.org/wiki/Indian_Institute_of_Technology_Roorkee'
      },
      knowsAbout: ['Product Management', 'Large Language Models', 'LLM Evaluation', 'Behavioral AI', 'Full-Stack Development', 'Compilers', 'Product Strategy', 'UX Research', 'Next.js', 'React', 'TypeScript', 'Python', 'AI Research', 'Machine Learning', 'Software Engineering'],
      worksFor: { '@type': 'Organization', name: 'EDcore', url: LINKS.edcore, foundingDate: '2025-06' },
      founder: { '@type': 'Organization', name: 'EDcore', url: LINKS.edcore, description: 'Education platform with 220+ users across exam prep, college selection, and career guidance' },
      sameAs: [LINKS.linkedin, LINKS.linkedin2, LINKS.github, LINKS.scholar, 'https://www.instagram.com/tharunr05/', 'https://zenodo.org/communities/tharun-rathod'],
      hasCredential: [
        { '@type': 'EducationalOccupationalCredential', name: 'B.Tech Electrical Engineering', credentialCategory: 'degree', educationalLevel: 'Undergraduate' },
        { '@type': 'EducationalOccupationalCredential', name: 'Product-led Growth Program', credentialCategory: 'certificate', recognizedBy: { '@type': 'Organization', name: 'pmcurve' } }
      ],
      award: [
        'JEE Advanced 2023 - AIR 23,496',
        'Telangana EAPCET - Rank 2,614',
        'Published Research - 5 papers'
      ]
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_ORIGIN}/#website`,
      url: SITE_ORIGIN,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: 'en',
      publisher: { '@id': PERSON_ID },
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${SITE_ORIGIN}/?q={search_term_string}`
        },
        'query-input': 'required name=search_term_string'
      }
    },
    {
      '@type': 'ProfilePage',
      '@id': `${SITE_ORIGIN}/#profile`,
      url: `${SITE_ORIGIN}/`,
      name: BRAND_TITLE,
      isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
      mainEntity: { '@id': PERSON_ID },
      primaryImageOfPage: imageObject(HERO_SHOT),
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_ORIGIN }
        ]
      }
    },
    {
      '@type': 'Organization',
      name: 'EDcore',
      url: LINKS.edcore,
      founder: { '@id': PERSON_ID },
      foundingDate: '2025-06',
      description: 'All-in-one education platform for Indian students - exam prep, college selection, mentorship, and career guidance',
      address: { '@type': 'PostalAddress', addressLocality: 'Roorkee', addressRegion: 'Uttarakhand', addressCountry: 'IN' },
      sameAs: [LINKS.edcore]
    }
  ]
}

// Runs before first paint: marks JS as on, and opens a linked door (/#product)
// so its panel is already showing when the page appears.
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var h=decodeURIComponent(location.hash.slice(1));if(${JSON.stringify(TRACKS.map((t) => t.slug))}.indexOf(h)>-1)d.dataset.track=h;}catch(e){}})()`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a className="skip" href="#main">Skip to content</a>
        <Sky />
        <Header />
        {children}
        <Footer />
        <SmoothScroll />
        <LiquidLens />
      </body>
    </html>
  )
}
