// Portfolio data - extracted to module level to prevent re-creation on render

export const IMAGES = {
  hero: '/main%20image.jpeg',
  build: '/my-image.jpeg',
  research: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=1216&h=896&fit=crop&q=80',
  systems: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1216&h=896&fit=crop&q=80',
  campus: '/images.jpg',
  lecturehall: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1216&h=896&fit=crop&q=80'
};

export const LINKS = {
  github: 'https://github.com/tharun99856',
  linkedin: 'https://www.linkedin.com/in/tharun-rathod',
  linkedin2: 'https://www.linkedin.com/in/tharun-rathod-0a1aa7412/',
  scholar: 'https://scholar.google.com/citations?user=lZyc30EAAAAJ',
  zenodo: 'https://zenodo.org/doi/10.5281/zenodo.19885744',
  edcore: 'https://edcore.tech',
  rune: 'https://tharun99856.github.io/rune/',
  consulting: 'https://docs.google.com/forms/d/e/1FAIpQLSeLdPhya4o3q1zTTKDd_OwcMAtbndD8T-w4ORTxuKYu3L22zw/viewform?usp=publish-editor',
  genome: 'https://github.com/tharun99856/genome-commit',
  genome_demo: 'https://stackblitz.com/github/tharun99856/genome-commit',
  genome_post: 'https://dev.to/tharun_rathod_780d2242e87/i-stored-git-repos-in-dna-before-my-curiosity-ran-outkiro-reed-solomon-5cgb',
  resume_founders: '/Tharun_Rathod_Resume_Founders_Office.pdf',
  cv: '/Tharun_Rathod_CV.pdf',
  resume_fullstack: '/Tharun_Rathod_Resume%20(1).pdf',
  resume_research: '/Tharun_Rathod_AI_Research_Resume.pdf',
  resume_ba_ux: '/Tharun_Rathod_PM_Resume%20(1).pdf'
};

export const GH = (repo) => `https://github.com/tharun99856/${repo}`;

export const DOMAINS = ['Education', 'Healthcare', 'Hiring', 'Developer Tools', 'Enterprise Systems', 'Research'];

export const STATS = [{
  value: '10+',
  label: 'Production systems'
}, {
  value: '5',
  label: 'Research papers'
}, {
  value: '484',
  label: 'Empirical trials'
}, {
  value: '2,000+',
  label: 'Colleges dataset'
}];

export const CHANNELS = [
  { region: 'GITHUB - CODE & PROJECTS', href: LINKS.github },
  { region: 'LINKEDIN - PROFESSIONAL', href: LINKS.linkedin },
  { region: 'ZENODO - PUBLISHED PAPER', href: LINKS.zenodo }
];

export const RESUMES = [
  { type: 'Founder’s Office', description: 'Research, analysis and execution. Updated December 2026.', href: LINKS.resume_founders },
  { type: 'Product Management', description: 'Product strategy, user research and growth', href: LINKS.resume_ba_ux },
  { type: 'AI Research', description: 'LLM evaluation, papers and production AI systems', href: LINKS.resume_research },
  { type: 'CV', description: 'One page: experience, projects, publications and skills', href: LINKS.cv },
  { type: 'Software Development', description: 'Full-stack engineering and product', href: LINKS.resume_fullstack }
];

export const FLAGSHIP = [{
  name: 'EDcore',
  tagline: 'All-in-one education OS for Indian students - live with 220+ users across exam prep, college selection, and career guidance.',
  description: [
    'Four production modules in one Next.js 16 monolith: ExamNotifi, CollegeTracker, Tutorix, NextTalk',
    'Shared auth (NextAuth), MongoDB schema, MSG91 OTP, Resend email automation, Airtable CRM sync',
    'Cross-module state management and notification engine tracking user behavior across features',
    'Grew to 220+ users organically through distribution experiments',
    '150K+ Google search impressions and 300 clicks in November 2026, with ₹0 spent on ads',
    'Built the investor deck and pitched EDcore at TiDES, IIT Roorkee’s incubator; started B2B outreach to junior colleges in Telangana and Andhra Pradesh'
  ],
  insight: 'The real moat isn\'t the code - it\'s the 2,000+ college dataset curated across 25 fields (hostel vibe, coding culture, campus life, placements, city tier, faculty, infrastructure, location advantages). Competitors have college names. EDcore has the depth students actually need to decide. The dataset took months of manual curation and is harder to replicate than the entire platform.',
  metrics: [
    { value: '220+', label: 'Active Users' },
    { value: '4', label: 'Live Modules' },
    { value: '2k+', label: 'Colleges' },
    { value: '25', label: 'Data Fields' }
  ],
  tags: ['Education', 'Next.js 16', 'MongoDB', 'NextAuth', 'TypeScript'],
  links: [{ label: 'edcore.tech', href: LINKS.edcore }, { label: 'MCP server', href: 'https://github.com/tharun99856/edcore-mcp' }],
  media: { type: 'video', src: '/projects/edcore recording.mp4', poster: '/projects/posters/edcore.jpg', ratio: '16 / 9' },
  gallery: [
    { src: '/projects/edcore-dashboard.jpg', alt: 'EDcore dashboard: college matches for a TG EAPCET rank, marked reach or likely', ratio: '1600 / 751' },
    { src: '/projects/edcore-examnotifi.jpg', alt: 'ExamNotifi, EDcore’s exam finder: pick a course and exam type to see deadlines and eligibility', ratio: '1600 / 763' }
  ]
}, {
  name: 'Genome Commit',
  tagline: 'Stores a git repository in simulated DNA and gets it back byte for byte. Built for the Kiroween 2026 hackathon.',
  description: [
    'Packs a git bundle into DNA strands at 2 bits per base, protected by Reed-Solomon parity: 19 data shards and 10 parity shards per block',
    'Screens every strand for 40–60% GC content and no run of more than three identical bases, and re-salts any strand that fails',
    'Uses git’s own SHA-1 checks to find corrupt objects, so the shards behind them decode as known erasures instead of unknown errors',
    '100 of 100 round trips came back lossless at 5% substitutions, 3% dropout and 10× coverage, in about 183 ms a trial'
  ],
  insight: 'Error-correcting codes repair twice as much when they know where the damage is. Git already knows: every object carries a SHA-1. Checking objects after a first decode turns unknown errors into known erasures, and Reed-Solomon can fill n − k erasures but only (n − k) / 2 unknown errors, so the repair capacity doubles without adding a single base. All of it runs in software. There is no wet lab, and every number here is simulated.',
  highlights: [
    'Built in Kiro: specs for strand screening, the error-correction layer and the MCP server; hooks that rerun the 100-trial property test whenever codec files change and block commits that fail it; steering rules that make the assistant label every result as simulated',
    'An MCP server with five tools (dna-encode, dna-decode, dna-verify, dna-archive-repo, dna-stats), so an agent can archive a repository from chat',
    'Replaced a buggy hand-written Reed-Solomon with wasm-reed-solomon-erasure, which took the test pass rate from 70% to 100%',
    'Writes standard FASTA files. The demo turns a 605-byte file into 29 strands and still recovers it after losing one'
  ],
  metrics: [
    { value: '100/100', label: 'Lossless round trips (simulated)' },
    { value: '2 bits', label: 'Per DNA base' },
    { value: '19 + 10', label: 'Data + parity shards' },
    { value: '183 ms', label: 'Average per trial' }
  ],
  tags: ['TypeScript', 'Reed-Solomon', 'Git', 'MCP', 'Kiro', 'Vitest'],
  links: [
    { label: 'GitHub', href: LINKS.genome },
    { label: 'Run it on StackBlitz', href: LINKS.genome_demo },
    { label: 'Write-up on dev.to', href: LINKS.genome_post }
  ],
  media: { type: 'video', src: '/projects/genome-commit-demo.mp4', poster: '/projects/posters/genome-commit.jpg', ratio: '1918 / 850' },
  gallery: [
    { src: '/projects/genome-commit.jpg', alt: 'Genome Commit cover art: a git history turning into bits, then into a DNA strand', ratio: '16 / 9' }
  ]
}, {
  name: 'Rune',
  tagline: 'An optimizing compiler that infers the optimal algorithm from your intent - and formally verifies correctness.',
  description: [
    'Parses intent keywords (group, order, take) → selects optimal algorithm (heap vs sort, BFS vs Dijkstra, Kadane)',
    'Three execution backends: interpreted Python, Numba JIT, native C++ with LLVM',
    'Automatic backend selection based on problem size with property-based testing',
    '115 test cases verify every optimization against naive baseline for correctness guarantees'
  ],
  insight: 'The innovation isn\'t one clever optimization - it\'s a repeatable framework for algorithmic selection. TOP_K selection happens at parse time (syntax-driven). BFS vs Dijkstra happens at runtime (graph structure inspection). Kadane detection happens from objective analysis (maximize + contiguous). Three structurally different decisions across three algorithm families, all automatically verified. It\'s proof that intent-level programming can outperform hand-coded solutions while guaranteeing correctness.',
  metrics: [
    { value: '3', label: 'Backends' },
    { value: '115', label: 'Tests' },
    { value: '5x', label: 'Speedup' },
    { value: 'Verified', label: 'Correct' }
  ],
  tags: ['Compiler', 'Python', 'C++', 'LLVM', 'Numba JIT'],
  links: [
    { label: 'Try in Browser', href: LINKS.rune },
    { label: 'GitHub', href: GH('rune') }
  ],
  media: { type: 'video', src: '/projects/rune recording.mp4', poster: '/projects/posters/rune.jpg', ratio: '16 / 9' }
}, {
  name: 'IITR Nexus',
  tagline: 'Unified campus intelligence - one query routes across academics, library, dining, events, and notices via parallel MCP retrieval.',
  description: [
    'Routes single query across 10+ campus systems using multiple MCP servers in parallel',
    'Intent classification determines which servers to query, confidence scoring ensures grounded responses',
    'Surfaces source when uncertain instead of guessing, reasoning panel visible to users',
    'Groq Llama 3.3 70B for intent detection with fallback handling when confidence drops'
  ],
  insight: 'Intent classification before routing reduces wrong-server queries significantly. The hallucination resistance mechanism is the key design choice - when confidence drops below threshold, the system returns a source reference instead of synthesizing an answer, preserving trust at the cost of convenience.',
  metrics: [
    { value: '5+', label: 'Data sources' },
    { value: 'MCP', label: 'Architecture' },
    { value: 'Parallel', label: 'Retrieval' },
    { value: 'Grounded', label: 'Responses' }
  ],
  tags: ['Education', 'MCP', 'Next.js', 'Groq Llama', 'TypeScript'],
  links: [{ label: 'GitHub', href: GH('IITRNEXUS') }],
  media: { type: 'video', src: '/projects/iitr nexus recording.mp4', poster: '/projects/posters/iitr-nexus.jpg', ratio: '16 / 9' }
}, {
  name: 'Canopy',
  tagline: 'Repo dependency visualization - parses Python and JS/TS imports via the GitHub API. No cloning. No local setup.',
  description: [
    'Parses Python and JS/TS imports directly from GitHub - no cloning, no local execution',
    'Builds interactive React Flow dependency graph with Gemini-generated module summaries',
    'MD5 caching prevents redundant parses, dark forest UI for extended analysis sessions',
    'Handles TypeScript path aliases, Python relative imports, dynamic requires'
  ],
  insight: 'Parsing imports without executing code requires careful alias resolution - TypeScript path aliases, Python relative imports, and dynamic requires all break naive string matching. The parser handles edge cases before graph construction, because a dependency graph with silent resolution failures is worse than none.',
  metrics: [
    { value: '2', label: 'Languages' },
    { value: '0', label: 'Clones' },
    { value: 'MD5', label: 'Cache' },
    { value: 'AI', label: 'Summaries' }
  ],
  tags: ['Developer Tools', 'React Flow', 'GitHub API', 'Gemini API', 'Next.js'],
  links: [
    { label: 'Live App', href: 'https://canopy-gdsc-iitr.vercel.app/' },
    { label: 'GitHub', href: 'https://github.com/tharun99856/CANOPY-GDSC-IITR' }
  ],
  media: { type: 'video', src: '/projects/canopy recording.mp4', poster: '/projects/posters/canopy.jpg', ratio: '16 / 9' }
}];

// Note: AI_BUILDS, DEV_TOOLS, UX_WORK, RESEARCH, EXPERIENCE, EDUCATION, SKILLS, SKILL_GROUPS
// are defined inline in page.tsx due to length - would need separate import for full extraction
