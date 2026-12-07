# Quick Start Checklist - Get SEO Rolling in 1 Hour

## ☐ Step 1: Update LinkedIn Posts (10 minutes)

Open `apps/web-next/lib/external-content.js`

**Option A: If you have LinkedIn posts**
- Replace `YOUR_POST_ID_1`, etc. with actual URLs
- Update dates to match publish dates

**Option B: If you haven't posted yet**
- Keep placeholders for now
- Posts will show "Coming Soon" until you publish
- Or delete entries and add later (safer)

## ☐ Step 2: Deploy to Vercel (5 minutes)

```bash
cd apps/web-next
npm run build  # Already done ✅
# Push to GitHub and Vercel will auto-deploy
# Or manual: vercel --prod
```

**Verify deployment:**
- Visit: `https://portfolio-tharun-gray.vercel.app/articles`
- Check: Individual article pages load
- Test: Share buttons work

## ☐ Step 3: Google Search Console (10 minutes)

1. Go to: [Google Search Console](https://search.google.com/search-console)
2. Add property: `portfolio-tharun-gray.vercel.app`
3. Verify ownership (HTML tag or DNS)
4. Submit sitemap: `https://portfolio-tharun-gray.vercel.app/sitemap.xml`
5. Request indexing for:
   - `https://portfolio-tharun-gray.vercel.app/`
   - `https://portfolio-tharun-gray.vercel.app/articles`
   - `https://portfolio-tharun-gray.vercel.app/flagship/edcore`

## ☐ Step 4: GitHub Profile (10 minutes)

1. Go to: `https://github.com/tharun99856/tharun99856`
2. Create/edit `README.md`
3. Copy template from `OFF_SITE_SEO_STRATEGY.md` → "GitHub Profile Optimization"
4. Replace placeholder URLs
5. Commit and push

**Key sections:**
- Portfolio link at top
- Featured projects table with portfolio links
- Contact section with portfolio link

## ☐ Step 5: Publish First LinkedIn Post (15 minutes)

Open `LINKEDIN_POST_GUIDE.md` → Pick one topic (easiest: Edcore growth story)

**Template ready to use:**
```
How I took Edcore from 0 to 220 users (organically) 📈

No paid ads. No VC money. Just product + distribution experiments.

[Full post text in guide]

Full story: https://portfolio-tharun-gray.vercel.app/flagship/edcore

#Startups #ProductManagement #Edtech #Founder #IITRoorkee #BuildInPublic
```

**After publishing:**
1. Copy LinkedIn post URL
2. Update `apps/web-next/lib/external-content.js` with URL
3. Redeploy: `npm run build && vercel --prod`

## ☐ Step 6: Google Scholar (5 minutes)

1. Go to: [Google Scholar Profile](https://scholar.google.com/citations?user=lZyc30EAAAAJ)
2. Edit bio: Add "Full portfolio: https://portfolio-tharun-gray.vercel.app"
3. For each paper:
   - Edit description
   - Add "Project page: [portfolio-url]/research/[paper-slug]"

## ☐ Step 7: Set Up Google Analytics (Optional, 5 minutes)

1. Create GA4 property: [Google Analytics](https://analytics.google.com)
2. Get measurement ID (G-XXXXXXXXXX)
3. Add to Next.js (see Next.js docs)

---

## Done! 🎉

**What you've accomplished:**
- ✅ Articles section live with SEO
- ✅ Sitemap submitted to Google
- ✅ GitHub profile optimized
- ✅ First LinkedIn post published (or ready to publish)
- ✅ Google Scholar backlinks added
- ✅ Foundation for 50+ backlinks

## Next 7 Days

**Day 2**: Publish LinkedIn post #2 (SurgeScope or TravelChecker)
**Day 4**: Publish LinkedIn post #3 (LLM Compliance Paradox)
**Day 7**: Check Google Search Console for indexing progress

## Next 30 Days

**Week 2**: Optimize LinkedIn profile (Featured section with portfolio links)
**Week 3**: Create ResearchGate profile, upload papers
**Week 4**: Write first Dev.to article, launch Product Hunt

## Tracking Progress

**Weekly Check:**
- [ ] Google Search Console → Impressions for "Tharun Rathod"
- [ ] LinkedIn → Profile views, post engagement
- [ ] Portfolio → Check analytics (once GA4 set up)

**Monthly Check:**
- [ ] Google "Tharun Rathod" → Count how many results are yours (target: 10+ in 3 months)
- [ ] Google Scholar → Citations growth
- [ ] LinkedIn → Follower growth
- [ ] Portfolio → Organic traffic (target: 100+/month in 3 months)

---

## Troubleshooting

**"Article pages not deploying"**
→ Check `external-content.js` syntax (commas, quotes)
→ Run `npm run build` locally to see errors

**"LinkedIn post not showing up in Google"**
→ Normal - takes 1-2 weeks for new content
→ Submit URL manually in Search Console

**"Sitemap shows 404"**
→ Check `app/sitemap.ts` exists
→ Verify imports work: `ITEMS`, `ALL_EXTERNAL_CONTENT`

---

## Files Reference

| File | Purpose |
|------|---------|
| `SEO_STRATEGY.md` | Master plan, timeline, metrics |
| `OFF_SITE_SEO_STRATEGY.md` | LinkedIn, GitHub, academic profiles |
| `LINKEDIN_POST_GUIDE.md` | Post templates, publishing workflow |
| `README_SEO_IMPLEMENTATION.md` | What was built, how it works |

**Start with Step 1-5. That's the 80/20 that gets 80% of the SEO benefit in 1 hour.** 🚀
