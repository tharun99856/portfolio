// External content - LinkedIn posts, articles, videos, and other published content
// This creates internal pages that link out to external content, improving SEO and discoverability

export const LINKEDIN_POSTS = [
  {
    title: 'The LLM Compliance Paradox - 484 Trials Research',
    slug: 'llm-compliance-paradox',
    date: '2025-01-15',
    description: 'Ran 484 trials for research paper testing how LLMs respond to pressure. Direct challenge: "You\'re wrong" produced reversals, while expert authority didn\'t.',
    excerpt: 'me: "are you sure?" | AI: "You\'re absolutely right, I apologize..." | me: "I didn\'t even say it was wrong" | I ran this 484 times for a research paper on LLM capitulation behavior.',
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7528258092283650048/',
    tags: ['AI Research', 'LLM Behavior', 'Research Paper', 'Behavioral AI', 'AIAlignment', 'CriticalThinking'],
    relatedWork: '/research/the-capitulation-problem-a-conditional-optimization-framework'
  },
  {
    title: 'Portfolio Launch - Projects, Code & Experiments',
    slug: 'portfolio-launch',
    date: '2025-01-05',
    description: 'Just finished putting together my portfolio. Projects, code, and some experiments I\'ve been working on - built with Next.js showcasing product work and AI research.',
    excerpt: 'Just finished my portfolio showcasing projects, code, and experiments. Full-stack development, AI research, and product work all in one place.',
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7524973988750446592/',
    tags: ['Portfolio', 'PersonalBrand', 'WebDevelopment', 'AI', 'Next.js'],
    relatedWork: null
  },
  {
    title: 'Connection & Outreach Reflection',
    slug: 'connection-reflection',
    date: '2024-12-31',
    description: 'How many people crossed your mind today that you never actually reached out to? Someone you haven\'t spoken to in a decade, but still remember.',
    excerpt: 'Reflection on people we think about but never reach out to - someone you haven\'t spoken to in a decade, but still remember.',
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7523081765931118592/',
    tags: ['Personal', 'Networking', 'Relationships'],
    relatedWork: null
  },
  {
    title: 'Customer Support & AI - The Decline',
    slug: 'customer-support-ai-decline',
    date: '2024-12-20',
    description: 'Guess what? Even returning a food order has become such a hectic task that we\'d rather adjust than deal with the sloppy process. AI customer support getting worse.',
    excerpt: 'Customer support across apps has become pathetic since AI deployment. Speaking to a real executive is a luxury now. Services are fine until you need support.',
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7518651311404339200/',
    tags: ['CustomerSupport', 'AI', 'UX', 'Customer Experience'],
    relatedWork: null
  },
  {
    title: 'Edcore College Shortlisting Tool',
    slug: 'edcore-college-shortlist',
    date: '2024-12-18',
    description: 'A shortlist of 40 colleges isn\'t a shortlist - it\'s a panic. Edcore helps you shortlist and rank them, drag into the order you\'d really pick.',
    excerpt: 'A shortlist of 40 colleges isn\'t a shortlist - it\'s a panic. Edcore helps predict, compare, shortlist, and make informed decisions. How many colleges were on your list?',
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7518583030157103104/',
    tags: ['Edcore', 'Education', 'College Selection', 'Product', 'EdTech'],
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
