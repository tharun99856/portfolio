# SEO & Backlink Strategy for Tharun Rathod Portfolio

## Current Status ✅

Your portfolio already has **strong SEO foundations**:
- ✅ Schema.org structured data (Person, Organization, WebSite, ProfilePage)
- ✅ Open Graph meta tags for social sharing
- ✅ Twitter Card metadata
- ✅ Proper semantic HTML with descriptive titles
- ✅ Canonical URLs
- ✅ robots.txt file
- ✅ Comprehensive keywords targeting both "Tharun Rathod" and "Tarun Rathod"

## What I Just Added 🎯

### 1. **Dynamic Sitemap** (`/sitemap.ts`)
- Auto-generates sitemap with all pages (homepage, divisions, projects, research, articles)
- Proper priority and change frequency signals to Google
- Updates automatically as you add content

### 2. **Articles Section** (`/articles` and `/articles/[slug]`)
- Internal pages linking to your LinkedIn posts, YouTube videos, Medium articles
- Each article gets its own URL on your domain with:
  - Full Schema.org Article markup
  - Open Graph metadata
  - Proper canonical URLs
  - Share buttons
- **Why this matters**: Google indexes YOUR domain's content about LinkedIn posts, not just LinkedIn's version

### 3. **External Content Data** (`lib/external-content.js`)
- Centralized file tracking all external content
- I've created 6 sample LinkedIn post entries - **you need to replace the URLs** with actual LinkedIn post links
- Easy to add YouTube videos, Medium articles, conference talks, etc.

## Action Items for You 🔥

### Immediate (Do Today)

1. **Replace LinkedIn Post URLs**
   - Open `apps/web-next/lib/external-content.js`
   - Replace `YOUR_POST_ID_1`, `YOUR_POST_ID_2`, etc. with actual LinkedIn post URLs
   - If you haven't posted these yet, write and publish them first, then add URLs

2. **Add Real LinkedIn Posts**
   - You have 6 great topics ready:
     - SurgeScope 2.0x wall analysis
     - Edcore dataset moat
     - LLM Compliance Paradox (Capitulation research)
     - Zomato Food Rescue anchoring
     - TravelChecker launch
     - Edcore 0→220 users growth story
   - Write these posts on LinkedIn (they're already outlined in the data file!)
   - Add the URLs back to `external-content.js`

3. **Google Search Console Setup**
   - Go to [Google Search Console](https://search.google.com/search-console)
   - Add your domain: `portfolio-tharun-gray.vercel.app`
   - Submit your sitemap: `https://portfolio-tharun-gray.vercel.app/sitemap.xml`
   - Request indexing for key pages:
     - Homepage
     - `/articles`
     - `/flagship/edcore`
     - `/research` pages

### Week 1-2

4. **Content Publishing Schedule**
   - **Week 1**: Publish 2-3 LinkedIn posts from the list above
   - **Week 2**: Publish remaining posts
   - Each LinkedIn post should:
     - Link back to your portfolio (e.g., "Full project details: portfolio-tharun-gray.vercel.app/flagship/edcore")
     - Use hashtags: #ProductManagement #AIResearch #IITRoorkee #Edcore
     - Tag relevant people/companies

5. **Update Google Scholar Profile**
   - Add link to portfolio in bio
   - For each of your 5 papers, add "Project page: [your-portfolio-url]" in description
   - This creates authoritative backlinks from Google Scholar

6. **GitHub Profile README**
   ```markdown
   # Tharun Rathod
   Product Engineer & AI Researcher at IIT Roorkee
   
   🔗 Portfolio: https://portfolio-tharun-gray.vercel.app
   📄 Research: 5 published papers on LLM evaluation & behavioral AI
   🚀 Founder: Edcore (220+ users)
   
   ## Featured Projects
   - [Edcore](https://portfolio-tharun-gray.vercel.app/flagship/edcore) - Education platform, 220+ users
   - [Rune Compiler](https://portfolio-tharun-gray.vercel.app/flagship/rune) - Intent-driven optimizing compiler
   - [Research Papers](https://portfolio-tharun-gray.vercel.app/research) - 5 papers on AI evaluation
   ```

### Week 3-4

7. **LinkedIn Profile Optimization**
   - **Headline**: "Product Engineer & AI Researcher | IIT Roorkee | Founder @Edcore (220+ users) | 5 Research Papers"
   - **About section**: Add portfolio link in first line
   - **Featured section**: Add direct links to:
     - Portfolio homepage
     - Best projects (Edcore, Rune, TravelChecker)
     - Research papers
     - LinkedIn posts with engagement

8. **Zenodo Author Profile**
   - You have 2 papers on Zenodo already
   - Create a Zenodo community: "Tharun Rathod - Research"
   - Add portfolio link to community description
   - Add all 5 papers to this community with cross-links

9. **Academic Profile Sites**
   - **ResearchGate**: Create profile, upload papers, add portfolio link
   - **Academia.edu**: Same as above
   - **ORCID**: Register for ORCID ID, link to portfolio
   - These are high-authority domains for backlinks

### Ongoing

10. **Regular Content Creation**
    - **LinkedIn**: 2-3 posts per week
      - Project launches
      - Research findings
      - Product teardowns
      - Building Edcore in public
    - **Dev.to / Medium**: 1 technical deep-dive per month
      - "Building a Multi-Modal Travel API for India"
      - "How I Built Edcore: Monolith Architecture for Education"
      - "LLM-as-Judge: Lessons from 484 Trials"

11. **Internal Linking Strategy**
    - Every project page should link to:
      - Related projects (already implemented)
      - Relevant research papers
      - LinkedIn posts discussing the project
      - `/articles` page
    - Research pages should link to:
      - Related projects
      - LinkedIn posts about findings
      - Other papers in same domain

12. **Backlink Building**
    - **IIT Roorkee channels**:
      - Student startup directory
      - Department website (Electrical Engineering student projects)
      - Campus hackathon/competition pages
    - **Product Hunt**: Launch Edcore, TravelChecker, IHateApplying
    - **Show HN**: Post Rune compiler, MCP servers on Hacker News
    - **Reddit**: r/ProductManagement, r/MachineLearning, r/IndiaTech (share insights, not spam)
    - **Dev community**: Comment on relevant Dev.to/Medium articles, link to your research

## Technical Improvements Done ✅

1. **Sitemap Generation**: Automatic XML sitemap at `/sitemap.xml`
2. **Article Pages**: SEO-optimized landing pages for all external content
3. **Structured Data**: Article schema for each post
4. **Canonical URLs**: Proper canonicalization throughout
5. **Internal Linking**: Cross-references between projects, research, and articles

## Key SEO Metrics to Track

### Google Search Console (Weekly)
- Impressions for "Tharun Rathod"
- Impressions for "Tarun Rathod IIT Roorkee"
- Impressions for "Edcore founder"
- Click-through rate on search results
- Average position for key queries

### LinkedIn Analytics (Weekly)
- Post impressions
- Profile views
- Link clicks to portfolio
- Follower growth

### Portfolio Analytics (Add Google Analytics)
- Organic search traffic
- Top landing pages
- Referral sources (LinkedIn, GitHub, Google Scholar)
- Time on page (content quality signal)

## Why This Strategy Works

1. **Domain Authority**: Your portfolio is the hub, everything links back to it
2. **Content Freshness**: Regular LinkedIn posts signal active development
3. **Backlink Diversity**: Academic (Zenodo, Scholar), Professional (LinkedIn), Technical (GitHub, Dev.to)
4. **Keyword Optimization**: Already targeting both name spellings + IIT Roorkee + Edcore + specific projects
5. **Social Proof**: 220+ users, 5 papers, 10+ projects - all verifiable

## Expected Timeline

- **Week 1-2**: Basic indexing, portfolio pages start appearing
- **Month 1**: "Tharun Rathod IIT Roorkee" first page
- **Month 2-3**: LinkedIn posts start ranking, project pages indexed
- **Month 3-6**: First page for "Edcore founder", research paper titles, project names
- **Month 6+**: Broad visibility for product/research keywords

## Red Flags to Avoid ❌

- ❌ Don't buy backlinks
- ❌ Don't spam Reddit/HN with portfolio links
- ❌ Don't keyword stuff (you already have good natural keyword usage)
- ❌ Don't duplicate content across Medium/Dev.to/LinkedIn (summarize + link instead)
- ❌ Don't forget to update `external-content.js` URLs before deploying

## Next Steps

1. Deploy the portfolio changes
2. Replace placeholder LinkedIn URLs in `external-content.js`
3. Write and publish those 6 LinkedIn posts
4. Submit sitemap to Google Search Console
5. Update GitHub profile README
6. Optimize LinkedIn profile
7. Set up Google Analytics

**The foundation is solid. Now it's about consistent content creation and strategic backlink building.** 🚀
