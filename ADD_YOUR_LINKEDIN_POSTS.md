# Add Your Existing LinkedIn Posts - Quick Guide

## Step 1: Get Your Post URLs

1. Go to: https://www.linkedin.com/in/tharun-rathod/recent-activity/all/
2. For each post you want to add:
   - Click the "..." menu on the post
   - Click "Copy link to post"
   - Or click the timestamp to open the post, then copy URL from browser

## Step 2: Match Your Posts to These Topics

Open `apps/web-next/lib/external-content.js` and replace the placeholder URLs.

Here are the 6 topics I created - **match your real posts to whichever ones you've actually written about**:

### Topic 1: SurgeScope 2.0x Wall
**If you posted about:** Surge pricing, pricing strategy, data analysis
- **Line 11**: Replace `YOUR_POST_ID_1` with your URL
- **Update date**: Line 9 to match when you posted

### Topic 2: Edcore Dataset Moat  
**If you posted about:** Edcore's competitive advantage, the college dataset
- **Line 20**: Replace `YOUR_POST_ID_2` with your URL
- **Update date**: Line 18

### Topic 3: LLM Compliance Paradox
**If you posted about:** Your Capitulation Problem research, LLM behavior
- **Line 29**: Replace `YOUR_POST_ID_3` with your URL  
- **Update date**: Line 27

### Topic 4: Zomato Food Rescue
**If you posted about:** Zomato UX, food delivery apps, behavioral design
- **Line 38**: Replace `YOUR_POST_ID_4` with your URL
- **Update date**: Line 36

### Topic 5: TravelChecker Launch
**If you posted about:** Launching TravelChecker, MCP development
- **Line 47**: Replace `YOUR_POST_ID_5` with your URL
- **Update date**: Line 45

### Topic 6: Edcore Growth Story
**If you posted about:** Growing Edcore, user acquisition, 0→220 journey
- **Line 56**: Replace `YOUR_POST_ID_6` with your URL
- **Update date**: Line 54

## Step 3: What If Your Posts Don't Match These Topics?

**NO PROBLEM!** Just edit the entries to match what you actually posted about.

For each post, change:
- `title`: Your actual post title/topic
- `slug`: URL-friendly version (lowercase, hyphens)
- `date`: When you posted (YYYY-MM-DD)
- `description`: One-line summary
- `excerpt`: 2-3 sentence summary
- `url`: Your LinkedIn post URL
- `tags`: Relevant tags (3-5)
- `relatedWork`: Link to portfolio project (or remove if not applicable)

## Step 4: Example - Real Post

Let's say you posted about Edcore reaching 220 users:

**Your LinkedIn URL**: `https://www.linkedin.com/posts/tharun-rathod_edcore-startup-iitroorkee-activity-7142891234567890123-AbCd`

**Update external-content.js**:
```javascript
{
  title: 'Edcore Reaches 220+ Users - The Journey',
  slug: 'edcore-220-users',
  date: '2025-11-15', // When you actually posted
  description: 'How we grew Edcore from 0 to 220 users organically without paid ads.',
  excerpt: 'Started in June 2025, now 220+ students using Edcore across exam prep, college selection, and mentorship. Here\'s how we did it.',
  url: 'https://www.linkedin.com/posts/tharun-rathod_edcore-startup-iitroorkee-activity-7142891234567890123-AbCd', // ← YOUR REAL URL
  tags: ['Edcore', 'Startup', 'Growth', 'IIT Roorkee'],
  relatedWork: '/flagship/edcore'
}
```

## Step 5: Quick Edit Template

Copy this and fill in for each of your posts:

```javascript
{
  title: 'YOUR_POST_TITLE',
  slug: 'your-post-slug',
  date: '2025-MM-DD',
  description: 'One line summary',
  excerpt: 'Longer 2-3 sentence summary for the card',
  url: 'PASTE_YOUR_LINKEDIN_URL_HERE',
  tags: ['Tag1', 'Tag2', 'Tag3'],
  relatedWork: '/flagship/project-name' // or remove this line
}
```

## Step 6: After Editing

```bash
cd apps/web-next
npm run build  # Test it builds
git add lib/external-content.js
git commit -m "feat: Add real LinkedIn post URLs"
git push
```

Vercel will auto-deploy in 2 minutes.

## Pro Tips

### Finding Your Top Posts
Look for posts with:
- Most engagement (likes, comments)
- About your major projects (Edcore, TravelChecker, Research)
- Showcase your skills (product, AI, development)

### How Many Posts to Add?
- **Minimum**: 3-5 posts (quality > quantity)
- **Ideal**: 6-10 posts
- **Maximum**: As many as you want!

Just copy the template structure for additional posts.

### What If I Haven't Posted About These Topics?

**Two options:**

**Option A - Add Different Posts**
Replace the 6 templates with YOUR actual posts (whatever they're about)

**Option B - Delete Unused Templates**
Remove entries you don't have posts for. The system works with 1 post or 100 posts.

## Example: Adding a Post About a Project

Let's say you posted about building a new feature:

```javascript
{
  title: 'Built CollegeTracker - 2000+ Colleges in Edcore',
  slug: 'collegetracker-launch',
  date: '2025-10-15',
  description: 'Launched CollegeTracker module in Edcore with 2000+ colleges across 25 data fields.',
  excerpt: 'Just launched CollegeTracker - 2000+ Indian colleges with depth data: hostel vibe, coding culture, placements, campus life. Students can finally make informed decisions.',
  url: 'https://www.linkedin.com/posts/tharun-rathod_...',
  tags: ['Edcore', 'Product Launch', 'Education', 'College Selection'],
  relatedWork: '/flagship/edcore'
}
```

## If You Have Posts in Other Languages

The system supports any language! Just update:
- `title`, `description`, `excerpt` in that language
- Keep `slug`, `date`, `url`, `tags` as-is

## Need Help?

**Common Issues:**

**Q: My LinkedIn URL looks different**
- Any format works! Could be:
  - `/posts/tharun-rathod_...`
  - `/feed/update/urn:li:activity:...`
  - `/posts/activity-...`
- Just copy whatever URL LinkedIn gives you

**Q: I don't have posts about these exact topics**
- No problem! Change the titles, descriptions to match YOUR posts
- The system is flexible - it's just a list of posts

**Q: Some of my posts don't relate to portfolio projects**
- Remove the `relatedWork:` line for those posts
- Or leave it out entirely

**Q: How do I add more than 6 posts?**
- Copy one of the existing entries
- Paste it after the last one (before the `];`)
- Update all fields with your new post info
- Don't forget the comma between entries!

## Quick Test

After editing:

1. Run `npm run build` - should succeed
2. Visit: `http://localhost:3000/articles` (after `npm run dev`)
3. Check: Your posts appear with correct titles, dates
4. Click: One post → Should link to your LinkedIn
5. Push: Commit and push to deploy

---

**JUST GRAB YOUR LINKEDIN POST URLS AND PASTE THEM IN!** 

The templates are suggestions - use what you've actually posted about. 🚀
