// The four audiences the site speaks to, and the Home copy that ties them together.
// Item copy itself stays in content.js / portfolio-data.js; this file only picks
// which items each audience sees and adds a short card line for each.

import { ITEMS, LINKS } from './records';
import { CERTIFICATES } from './content';

export const HOME = {
  eyebrow: 'Electrical Engineering · IIT Roorkee · Class of 2027',
  lede: 'I take ideas from zero to real.',
  background: [
    'I founded EDcore, an education platform for Indian students, and I take ideas to the people who can back them, from investors at TiDES to the makers of Bro Code.',
    'To get there I research what is hard and build the software myself: papers on how language models behave, a compiler, tools for my campus. It reads like four jobs. It is one habit: find the problem, size the market, shape the product, research the hard part, then ship it.'
  ],
  facts: [
    { value: '1', label: 'company founded' },
    { value: '5', label: 'research papers' },
    { value: '10+', label: 'systems shipped' }
  ],
  availability: 'Open to work · Remote, Bangalore or Hyderabad',
  prompt: 'Pick what you’re here for.'
};

// One line per item for cards. The full write-up stays on the item page.
const BLURB = {
  '/flagship/edcore': 'Education platform for Indian students: discovery, product, build, distribution and the investor deck, solo.',
  '/flagship/genome-commit': 'Stores a Git repository in simulated DNA and recovers it byte for byte. Built for Kiroween 2026.',
  '/flagship/rune': 'An optimising compiler that infers the algorithm from intent and verifies it. Three backends, 115 tests.',
  '/flagship/iitr-nexus': 'One campus question routed in parallel across academics, library, dining, events and notices over MCP.',
  '/flagship/canopy': 'Maps a repository’s Python and JS/TS imports through the GitHub API. No cloning, no setup.',
  '/ai-ml/ihateapplying': 'Upload a CSV, get personalised outreach emails and DMs, push them straight to Gmail.',
  '/ai-ml/phc-queue-management-system': 'Token and wait-time system for primary health centres, piloted at a children’s clinic in Hyderabad.',
  '/ai-ml/nifty-50-investment-intelligence': '21 years of NIFTY-50 data, with Hidden Markov Models detecting bull and bear regime shifts.',
  '/systems/smartasset': 'Enterprise asset management: 56+ assets, zero double-bookings, a full audit trail.',
  '/systems/travelchecker': 'Multi-modal route comparison for India, like cab to airport to flight: MCP server, REST API and dashboard.',
  '/systems/wayfound': 'AI outing planner for Hyderabad: real venues, timings and costs for your group and budget.',
  '/systems/surgescope': 'Arc elasticity on 50,000 ride records found the 2.0x surge wall where completions fall off a cliff.',
  '/product-studies/kallu-indobevs': 'Pitched a packaged-toddy brand to IndoBevs, the company behind Bro Code. They passed, and I wrote down why.',
  '/product-studies/bournvita-the-marketing-reset': 'Won 3rd place at MarkHub24’s The Marketing Reset, out of 97 colleges: a co-built plan to win back parents after the sugar row.',
  '/product-studies/helios-winter-hackathon': 'Costed three ways for India to pay for satellite checks on illegal buildings, and argued against the ₹2,796 crore one.',
  '/ai-ml/dramadapt-qa': 'Checks Telugu dubbing scripts line by line before recording. I pre-registered the test, and it came back NO-GO.',
  '/systems/askfirst': 'Chat agent that rescues failed cash-on-delivery orders. Asks first, confirms the exact change, writes once.',
  '/product-studies/maggi-customs': 'A 40-page product hypothesis for Nestlé India: a modular instant-noodle range for Gen Z students.',
  '/product-studies/tata-neu-product-teardown-gen-z-engagement-and': 'Why students buy once on Tata Neu and go dormant for months, and two product cases to fix it.',
  '/product-studies/edit-journey': 'Spotted a refund trap in Hyderabad Metro’s QR tickets, prototyped the fix in Figma and pitched it to them.',
  '/product-studies/food-delivery-battle': 'Behavioural teardown of five delivery apps, including an anchoring trick that inflated savings by ₹70.',
  '/research/the-capitulation-problem': 'When does a language model drop a correct answer under pushback? 484 trials. Sole author.',
  '/research/specialist-generalist-and-hybrid-llm': 'Specialist, generalist and hybrid LLMs compared on 75 algorithmic coding problems. Sole author.',
  '/research/dual-transformer-cross-attention-multimodal': 'Two transformers with cross-attention for multimodal emotion recognition. Co-author.',
  '/research/phonological-fidelity-and-convergent': 'How sounds survive across Indo-European languages. Published open access on Zenodo. Sole author.'
};

// Short card titles where the full title is long.
const SHORT = {
  '/product-studies/maggi-customs': 'MAGGI CUSTOMS',
  '/product-studies/tata-neu-product-teardown-gen-z-engagement-and': 'Tata Neu teardown',
  '/product-studies/edit-journey': 'Edit Journey',
  '/product-studies/food-delivery-battle': 'Food delivery battle',
  '/product-studies/bournvita-the-marketing-reset': 'Bournvita: the marketing reset',
  '/product-studies/helios-winter-hackathon': 'HELIOS: paying for satellites',
  '/research/the-capitulation-problem': 'The Capitulation Problem',
  '/research/specialist-generalist-and-hybrid-llm': 'Specialist, generalist or hybrid LLMs',
  '/research/dual-transformer-cross-attention-multimodal': 'Dual-transformer emotion recognition',
  '/research/phonological-fidelity-and-convergent': 'Phonological fidelity in Indo-European',
  '/ai-ml/phc-queue-management-system': 'PHC queue system',
  '/ai-ml/nifty-50-investment-intelligence': 'NIFTY-50 intelligence'
};

const ROLE_LINE = {
  '/experience/edcore': 'Took EDcore from problem discovery to UX, build, launch and growth, then pitched it at TiDES, IIT Roorkee’s incubator.',
  '/experience/iit-roorkee': 'Five papers across AI evaluation, behavioural AI, electrical engineering and linguistics.',
  '/experience/r-k-intelliserve-startup': 'Turned SME client requirements into working AI systems: DAG-based ML pipelines, integrations and production fixes.',
  '/experience/hiring-bazaar-ai': 'Shipped the careers platform end to end, then cut API time 30% and first load 25%.'
};

export const TRACKS = [
  {
    slug: 'founders-office',
    name: 'Founder’s Office',
    accent: '#e3c07e',
    teaser: 'Strategy, pitches and zero-to-one execution.',
    headline: 'I build the company, not just the product.',
    pitch: 'EDcore is mine end to end: the problem, the product, the code, the growth and the investor deck. I take ideas to the people who can say yes, and when they say no, I write down why.',
    items: ['/flagship/edcore', '/product-studies/bournvita-the-marketing-reset', '/product-studies/kallu-indobevs', '/product-studies/helios-winter-hackathon', '/product-studies/maggi-customs', '/systems/surgescope'],
    roles: ['/experience/edcore', '/experience/r-k-intelliserve-startup'],
    resume: { label: 'Founder’s Office résumé', href: LINKS.resume_founders }
  },
  {
    slug: 'product',
    name: 'Product',
    accent: '#ef9a7f',
    teaser: 'Teardowns, proposals and products people use.',
    headline: 'I find where products break, then fix them.',
    pitch: 'Teardowns of Tata Neu and five food-delivery apps, a fix I pitched straight to Hyderabad Metro, and EDcore, which I run as its product owner from discovery to growth.',
    items: ['/product-studies/tata-neu-product-teardown-gen-z-engagement-and', '/systems/askfirst', '/product-studies/edit-journey', '/product-studies/food-delivery-battle', '/flagship/edcore', '/ai-ml/ihateapplying'],
    roles: ['/experience/edcore'],
    certificate: CERTIFICATES[0],
    resume: { label: 'Product Management résumé', href: LINKS.resume_ba_ux }
  },
  {
    slug: 'research',
    name: 'AI Research',
    accent: '#b2a6ff',
    teaser: 'How language models behave, and when to trust them.',
    headline: 'Can a model be trusted about its own answer?',
    pitch: 'Five papers across AI evaluation, behavioural AI, electrical engineering and linguistics, two of them sole-authored. My current work asks when a model’s confidence is worth believing.',
    items: ['/research/the-capitulation-problem', '/research/specialist-generalist-and-hybrid-llm', '/research/dual-transformer-cross-attention-multimodal', '/research/phonological-fidelity-and-convergent', '/ai-ml/dramadapt-qa', '/ai-ml/nifty-50-investment-intelligence'],
    roles: ['/experience/iit-roorkee'],
    resume: { label: 'AI Research résumé', href: LINKS.resume_research }
  },
  {
    slug: 'engineering',
    name: 'Engineering',
    accent: '#7fd0e0',
    teaser: 'Compilers, DNA storage and full-stack systems.',
    headline: 'I ship the whole stack, then make it fast.',
    pitch: 'An optimising compiler with three backends, a Git repository stored in simulated DNA, a campus assistant over MCP, and production work: ML pipelines at a startup and a careers platform I made 30% faster.',
    items: ['/flagship/rune', '/flagship/genome-commit', '/flagship/iitr-nexus', '/flagship/canopy', '/systems/smartasset', '/ai-ml/phc-queue-management-system', '/systems/travelchecker', '/systems/wayfound', '/systems/askfirst'],
    roles: ['/experience/r-k-intelliserve-startup', '/experience/hiring-bazaar-ai'],
    resume: { label: 'CV', href: LINKS.cv }
  }
];

const byHref = new Map(ITEMS.map((it) => [it.href, it]));
const shortTitle = (it) => SHORT[it.href] || (it.kind === 'role' ? it.company : it.title.split(':')[0].split(' - ')[0]);

/** Cards for a track: the item plus its short title and one-line blurb. */
export const trackItems = (t) => t.items.map((h) => byHref.get(h)).filter(Boolean)
  .map((it) => ({ item: it, title: shortTitle(it), blurb: BLURB[it.href] || it.sub }));

/** Roles for a track, each with a one-line summary. */
export const trackRoles = (t) => t.roles.map((h) => byHref.get(h)).filter(Boolean)
  .map((it) => ({ item: it, line: ROLE_LINE[it.href] || it.description }));

export const track = (slug) => TRACKS.find((t) => t.slug === slug);

/** The first track an item appears in (roles included); used for "back to" links. */
export const primaryTrack = (href) => TRACKS.find((t) => t.items.includes(href) || t.roles.includes(href)) || null;

/** Every track an item appears in. */
export const tracksOf = (href) => TRACKS.filter((t) => t.items.includes(href) || t.roles.includes(href));

export { shortTitle };
