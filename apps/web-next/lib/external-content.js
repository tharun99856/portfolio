// External content - LinkedIn posts, articles, videos, and other published content
// This creates internal pages that link out to external content, improving SEO and discoverability

export const LINKEDIN_POSTS = [
  {
    title: 'The 2.0x Wall: Where Surge Pricing Breaks',
    slug: 'surge-pricing-2x-wall',
    date: '2026-01-15',
    description: 'Analysis of 50,000 ride-hailing trips revealing the critical 2.0x multiplier where completion rates fall off a cliff. Commercial areas are most price-sensitive, transit hubs almost inelastic.',
    excerpt: 'Found the 2.0x wall in surge pricing: up to 1.5x riders stay, 1.5-2.0x completion drops sharply, above 2.0x only desperate riders left. Zone-based caps recommended.',
    url: 'https://www.linkedin.com/feed/update/YOUR_POST_ID_1/', // Replace with actual URL
    tags: ['Product Analytics', 'Pricing Strategy', 'Data Analysis', 'Behavioral Economics'],
    relatedWork: '/systems/surgescope'
  },
  {
    title: 'Why Edcore\'s College Dataset is the Real Moat',
    slug: 'edcore-dataset-moat',
    date: '2026-01-10',
    description: '2,000+ colleges with 25 depth fields - hostel vibe, coding culture, campus life. Competitors have college names, Edcore has the depth students need to decide.',
    excerpt: 'The real moat isn\'t the code - it\'s the 2,000+ college dataset curated across 25 fields. Took months of manual curation and is harder to replicate than the entire platform.',
    url: 'https://www.linkedin.com/feed/update/YOUR_POST_ID_2/', // Replace with actual URL
    tags: ['Edcore', 'Product Strategy', 'Education', 'Competitive Advantage'],
    relatedWork: '/flagship/edcore'
  },
  {
    title: 'The Compliance Paradox: When LLMs Refuse Direct Challenges',
    slug: 'llm-compliance-paradox',
    date: '2025-12-20',
    description: '484 trials with Gemma 4B revealed the P4 anomaly: direct challenge produced 64.6% hard reversals vs expert authority 0%. Research published on Zenodo.',
    excerpt: '42.8% combined capitulation within human-predicted range. But P4 anomaly showed direct challenge produced 64.6% hard reversals vs expert authority 0% - the Compliance Paradox.',
    url: 'https://www.linkedin.com/feed/update/YOUR_POST_ID_3/', // Replace with actual URL
    tags: ['AI Research', 'LLM Behavior', 'Research Paper', 'Behavioral AI'],
    relatedWork: '/research/the-capitulation-problem-a-conditional-optimization-framework'
  },
  {
    title: 'Zomato\'s Food Rescue Anchoring Exploit',
    slug: 'zomato-food-rescue-exploit',
    date: '2025-12-15',
    description: 'UX teardown revealing how Zomato\'s Food Rescue screen inflates perceived savings by ₹70 through deliberate anchoring - framing effect in action.',
    excerpt: 'Found deliberate anchoring in Zomato Food Rescue that inflated perceived savings by ₹70. ₹120 off above ₹199 outperforms 60% off up to ₹120 - same money, better conversion.',
    url: 'https://www.linkedin.com/feed/update/YOUR_POST_ID_4/', // Replace with actual URL
    tags: ['UX Analysis', 'Behavioral Design', 'Product Teardown', 'Framing Effect'],
    relatedWork: '/product-studies/food-delivery-battle-swiggy-vs-zomato-vs-eatsure-vs-dominos-vs-kfc'
  },
  {
    title: 'TravelChecker: Multi-Modal Journey Optimization for India',
    slug: 'travelchecker-launch',
    date: '2025-12-01',
    description: 'Launched MCP server finding composite routes most travel apps miss - cab to airport + flight often beats direct train across 117 Indian cities.',
    excerpt: 'Built MCP server comparing 5 travel modes across 117 Indian cities. Finds multi-leg journeys aggregators miss. Live API + Claude Desktop integration.',
    url: 'https://www.linkedin.com/feed/update/YOUR_POST_ID_5/', // Replace with actual URL
    tags: ['MCP Development', 'Travel Tech', 'API Integration', 'India'],
    relatedWork: '/systems/travelchecker'
  },
  {
    title: 'From 0 to 220 Users: Edcore Growth Story',
    slug: 'edcore-growth-story',
    date: '2025-11-20',
    description: 'How I grew Edcore from zero to 220+ users organically - product-market fit, distribution experiments, and user acquisition without paid ads.',
    excerpt: 'Took Edcore from problem discovery → UX → development → deployment → 220+ users organically. 2.7K+ impressions through distribution experiments. The founding journey.',
    url: 'https://www.linkedin.com/feed/update/YOUR_POST_ID_6/', // Replace with actual URL
    tags: ['Startup Journey', 'User Acquisition', 'Growth', 'Founder Story'],
    relatedWork: '/flagship/edcore'
  }
];

export const YOUTUBE_VIDEOS = [
  // Add any YouTube videos/presentations you create
  // {
  //   title: 'Demo: TravelChecker MCP Server',
  //   slug: 'travelchecker-demo',
  //   date: '2026-01-20',
  //   description: 'Video walkthrough of TravelChecker MCP server - multi-modal travel comparison.',
  //   url: 'https://youtube.com/watch?v=YOUR_VIDEO_ID',
  //   tags: ['Demo', 'MCP', 'Developer Tools'],
  //   relatedWork: '/systems/travelchecker'
  // }
];

export const MEDIUM_ARTICLES = [
  // Add Medium/Dev.to articles if you publish there
  // {
  //   title: 'Building a Multi-Modal Travel API for India',
  //   slug: 'building-travelchecker',
  //   date: '2026-01-18',
  //   description: 'Technical deep-dive into TravelChecker architecture...',
  //   url: 'https://medium.com/@tharunrathod/YOUR_ARTICLE',
  //   tags: ['Technical Writing', 'API Design', 'Architecture'],
  //   relatedWork: '/systems/travelchecker'
  // }
];

export const ALL_EXTERNAL_CONTENT = [
  ...LINKEDIN_POSTS,
  ...YOUTUBE_VIDEOS,
  ...MEDIUM_ARTICLES
].sort((a, b) => new Date(b.date) - new Date(a.date));

// Group by content type for navigation
export const CONTENT_BY_TYPE = {
  linkedin: LINKEDIN_POSTS,
  youtube: YOUTUBE_VIDEOS,
  medium: MEDIUM_ARTICLES
};

// SEO-optimized descriptions for external content landing pages
export const EXTERNAL_CONTENT_META = {
  title: 'Articles & Posts by Tharun Rathod - Product Analysis, AI Research, Building in Public',
  description: 'Published writing on product strategy, AI research, startup building, and technical deep-dives. LinkedIn posts, Medium articles, and videos by Tharun Rathod, product engineer at IIT Roorkee.',
  keywords: [
    'Tharun Rathod articles',
    'Tharun Rathod LinkedIn posts',
    'Edcore blog',
    'Product analysis',
    'AI research writing',
    'Technical writing India',
    'Startup building blog'
  ]
};
