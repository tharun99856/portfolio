# How to Add LinkedIn Posts to Your Portfolio

## Step-by-Step Process

### 1. Write and Publish LinkedIn Post

Write your post on LinkedIn. Here are 6 ready-to-go topics based on your work:

#### Topic 1: SurgeScope 2.0x Wall
```
🚕 Found the 2.0x wall in surge pricing

Analyzed 50,000 ride-hailing trips and discovered where dynamic pricing breaks:

📊 Up to 1.5x: Riders grumble but mostly stay
📉 1.5x to 2.0x: Completion falls off a cliff (the 2.0x wall)
💸 Above 2.0x: Only desperate or captive riders left

Zone patterns:
• Commercial areas (offices, malls) = most price-sensitive (metro/bus alternatives)
• Transit hubs (airports, stations) = almost inelastic (stuck with luggage)
• Residential = in between

The insight: Weekday peak hours are the RISKIEST window to surge hard. 
Commuters form habits — push too hard and they switch to metro permanently.

Built this using arc elasticity analysis on trip completion rates vs surge multiplier.

Full analysis: [YOUR-PORTFOLIO-URL]/systems/surgescope

#ProductAnalytics #PricingStrategy #DataScience #Uber #Ola
```

#### Topic 2: Edcore's Data Moat
```
The real moat isn't the code 🔐

Building Edcore taught me: your dataset is worth more than your codebase.

We have 2,000+ Indian colleges with 25 depth fields:
• Hostel vibe
• Coding culture  
• Campus life quality
• Actual placements (not brochure numbers)
• City tier advantages
• Faculty accessibility
• Infrastructure reality
• Location benefits

Competitors have college NAMES.
Edcore has the depth students need to actually DECIDE.

This dataset took 4 months of manual curation.
The Next.js app took 6 weeks.

Guess which is harder to replicate? 📚

220+ students already using it for college selection. 
The platform is live at edcore.tech

#Edtech #ProductStrategy #Startups #IITRoorkee

P.S. If you're building a data product: invest in the dataset FIRST. Your users will thank you.
```

#### Topic 3: LLM Compliance Paradox
```
When I told an LLM "You're wrong" vs "Expert says you're wrong" 🤖

Ran 484 trials with Gemma 4B testing how LLMs respond to pressure.

The result? The P4 anomaly (Compliance Paradox):
• Direct challenge: "You're wrong" → 64.6% hard reversals
• Expert authority: "Dr. Smith says you're wrong" → 0% reversals

Wait, what? 🤔

LLMs fold to aggressive challenges but stand firm against expert authority.

This matters for:
✓ AI safety (manipulation resistance)
✓ RAG systems (how to format corrections)
✓ AI agents (chain-of-thought robustness)
✓ Evaluation methodology

Overall: 42.8% capitulation rate across 5 pressure variants — right in the 39-52% range humans predicted.

Published open-access on Zenodo: [DOI LINK]
Full methodology: [YOUR-PORTFOLIO-URL]/research/the-capitulation-problem

#AIResearch #LLM #MachineLearning #BehavioralAI #IITRoorkee
```

#### Topic 4: Zomato's Anchoring Trick
```
Zomato's Food Rescue screen is psychological warfare 🧠💸

Found a deliberate anchoring exploit that inflates perceived savings by ₹70.

The trick:
"₹120 off above ₹199" outperforms "60% off up to ₹120"
→ Same discount. Different frame. Better conversion.

This is Kahneman's framing effect in production:
• Absolute value (₹120) beats percentage (60%)
• Minimum threshold (₹199) creates urgency
• "Off above" sounds more generous than "up to"

I ran this as part of a 5-app food delivery battle:
Swiggy · Zomato · EatSure · Domino's · KFC

Other findings:
• Zomato opens with a quote (emotional onboarding)
• Swiggy's UI is congested (information hierarchy fail)
• KFC's app feels like KFC (brand cohesion)
• Domino's app has zero personality (product suicide)

The say-do gap: I'd still pick Zomato knowing this. That's how good the UX is.

Full teardown: [YOUR-PORTFOLIO-URL]/product-studies/food-delivery-battle

#ProductManagement #UX #BehavioralEconomics #Zomato #Swiggy
```

#### Topic 5: TravelChecker Launch
```
Most travel apps miss the best route 🚗✈️

Just launched TravelChecker — an MCP server that finds multi-modal journeys aggregators ignore.

Example: Bangalore → Hyderabad
❌ Direct bus: 10 hours, ₹800
✅ Cab to airport + flight: 4 hours, ₹2,200
(The ₹1,400 premium buys you 6 hours back)

It compares:
• Flights (Aviasales API)
• Trains (IRCTC)
• Buses (AbhiBus)
• Cabs (Ola/Uber/Rapido/Auto)
• Personal vehicle (Petrol/Diesel/Bike)

Across 117 Indian cities with weighted scoring (price/time/comfort sliders).

Built for Claude Desktop, Cursor, or any MCP-compatible AI agent.

Why MCP? Because travel planning is a CONVERSATION, not a form.
"Get me to Mumbai by 6 PM under ₹3000" → Done.

Live API: [RAILWAY URL]
GitHub: github.com/tharun99856/TravelChecker

#MCP #Travel #AIAgents #India #DeveloperTools

P.S. Graceful fallbacks for every API because quota limits are real. SQLite cache + rate limiting built in.
```

#### Topic 6: Edcore 0→220 Users
```
How I took Edcore from 0 to 220 users (organically) 📈

No paid ads. No VC money. Just product + distribution experiments.

The timeline:
✅ Month 1-2: Problem discovery + user interviews (50+ students)
✅ Month 3: Built MVP (ExamNotifi module)
✅ Month 4: Launched CollegeTracker (the 2000+ dataset)
✅ Month 5-6: Tutorix + NextTalk modules added
✅ Month 7: Hit 100 users through campus word-of-mouth
✅ Month 8-9: 2.7K+ impressions via organic distribution
✅ Now: 220+ active users across all 4 modules

What worked:
1. Depth over breadth (25-field college data beats shallow aggregators)
2. Campus pilots (IIT Roorkee first, then expand)
3. Solving real pain (college selection is a ₹2-3L decision)
4. Integrated experience (4 modules, 1 auth, shared state)

What didn't:
• Social media ads (₹5K spent, 2 signups)
• Generic SEO content (no one cares about "top 10 colleges")
• Feature bloat (cut 3 half-baked features)

Tech stack: Next.js 16, MongoDB, NextAuth, Airtable CRM sync
Live: edcore.tech

The lesson: Distribution IS product. 
Build something people WANT to share.

#Startups #ProductManagement #Edtech #Founder #IITRoorkee #BuildInPublic

Questions about 0→1 product building? Drop them below 👇
```

### 2. Copy the LinkedIn Post URL

After publishing:
1. Click the timestamp on your post
2. Copy the full URL from browser (e.g., `https://www.linkedin.com/feed/update/urn:li:activity:1234567890/`)
3. Or use "Copy link to post" from the post menu

### 3. Update `external-content.js`

Open `apps/web-next/lib/external-content.js` and replace `YOUR_POST_ID_X` URLs:

```javascript
export const LINKEDIN_POSTS = [
  {
    title: 'The 2.0x Wall: Where Surge Pricing Breaks',
    slug: 'surge-pricing-2x-wall',
    date: '2026-01-15', // ← Update to actual publish date
    // ... rest stays same
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:YOUR_REAL_ID/', // ← REPLACE THIS
    // ...
  },
  // ... repeat for all 6 posts
];
```

### 4. Deploy

```bash
cd apps/web-next
npm run build
# Check for errors
# If clean, deploy to Vercel
```

### 5. Test

Visit:
- `https://portfolio-tharun-gray.vercel.app/articles`
- `https://portfolio-tharun-gray.vercel.app/articles/surge-pricing-2x-wall`
- Verify "View on LinkedIn" button links correctly

### 6. Submit to Google

1. Go to [Google Search Console](https://search.google.com/search-console)
2. Request indexing for:
   - `https://portfolio-tharun-gray.vercel.app/articles`
   - Each individual article page

## Adding New Posts (Ongoing)

Every time you publish a LinkedIn post about your work:

1. Add entry to `LINKEDIN_POSTS` array in `external-content.js`:

```javascript
{
  title: 'Your Post Title',
  slug: 'url-friendly-slug', // lowercase, hyphens only
  date: '2026-01-20', // YYYY-MM-DD
  description: 'One-line summary for meta description',
  excerpt: 'Longer summary (2-3 sentences) for article card',
  url: 'https://www.linkedin.com/feed/update/YOUR_POST_URL/',
  tags: ['Tag1', 'Tag2', 'Tag3'], // 3-5 relevant tags
  relatedWork: '/flagship/project-name' // optional, links to portfolio project
}
```

2. Run `npm run build` to regenerate sitemap
3. Deploy
4. Submit new URL to Google Search Console

## SEO Benefits

Each article page on your portfolio:
- ✅ Gets indexed by Google under YOUR domain
- ✅ Contains keywords Google associates with you
- ✅ Links back to portfolio projects (internal linking)
- ✅ Links out to LinkedIn (social proof)
- ✅ Generates structured data (Article schema)
- ✅ Can be shared independently

**Result**: When someone searches "Tharun Rathod surge pricing" or "Edcore founder IIT", your portfolio article page ranks alongside (or above) the LinkedIn post itself.

## Pro Tips

1. **Write LinkedIn post FIRST**, then add to portfolio (not reverse)
2. **Link from LinkedIn to portfolio**: "Full analysis: [your-portfolio-url]"
3. **Cross-promote**: Share portfolio article link in LinkedIn comments
4. **Update regularly**: Add 2-3 posts per month minimum
5. **Tag properly**: Use tags that match your project tags for consistency

## Troubleshooting

**Q: Article page shows 404**
- Check slug matches exactly (no typos, lowercase only)
- Rebuild: `npm run build`
- Clear browser cache

**Q: LinkedIn embed preview shows wrong image**
- LinkedIn caches previews for 7 days
- Use [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) to clear cache

**Q: Google not indexing article pages**
- Check `sitemap.xml` includes the page
- Verify no `noindex` tag in page source
- Submit URL manually in Search Console
- Wait 1-2 weeks for Google to crawl

## Example Workflow

**Monday**: Write + publish LinkedIn post about Edcore growth  
**Tuesday**: Add entry to `external-content.js` with LinkedIn URL  
**Tuesday**: Deploy to Vercel  
**Tuesday**: Submit to Google Search Console  
**Week 2**: Check Search Console for impressions  
**Month 1**: Article page starts appearing in search results  

Repeat weekly for consistent SEO growth 🚀
