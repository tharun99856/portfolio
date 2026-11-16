// Tells IndexNow search engines (Bing, Yandex, Seznam, Naver) to recrawl every
// page in the live sitemap. Bing feeds ChatGPT search, Copilot and DuckDuckGo,
// so this is how the site shows up outside Google.
//
// Run after a production deploy, once the key file is live:
//   npm run indexnow            submit
//   npm run indexnow -- --dry   list what would be submitted, send nothing

const SITE = process.env.INDEXNOW_SITE || 'https://tharunrathod.me'
const KEY = 'e98e718c1f79ab45a124f6a41914d751' // public by design: served at /<KEY>.txt
const ENDPOINT = 'https://api.indexnow.org/indexnow'
const dryRun = process.argv.includes('--dry')

const fail = (msg) => {
  console.error(`indexnow: ${msg}`)
  process.exit(1)
}

const keyLocation = `${SITE}/${KEY}.txt`
const keyRes = await fetch(keyLocation)
const served = keyRes.ok ? (await keyRes.text()).trim() : ''
if (served !== KEY) fail(`key file not live at ${keyLocation} (HTTP ${keyRes.status}); deploy first`)

const sitemapRes = await fetch(`${SITE}/sitemap.xml`)
if (!sitemapRes.ok) fail(`sitemap returned HTTP ${sitemapRes.status}`)
const xml = await sitemapRes.text()
// <loc> only: <image:loc> entries are photos, not pages.
const urlList = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1])
if (urlList.length === 0) fail('sitemap has no <loc> entries')

const host = new URL(SITE).host
const foreign = urlList.filter((u) => new URL(u).host !== host)
if (foreign.length) fail(`sitemap lists URLs on another host: ${foreign.slice(0, 3).join(', ')}`)

console.log(`indexnow: ${urlList.length} URLs from ${SITE}/sitemap.xml`)
if (dryRun) {
  for (const u of urlList) console.log(`  ${u}`)
  console.log('indexnow: dry run, nothing sent')
  process.exit(0)
}

const res = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key: KEY, keyLocation, urlList })
})
// 200 = accepted, 202 = accepted, key check pending. Anything else is a real error.
if (res.status !== 200 && res.status !== 202) {
  fail(`${ENDPOINT} answered HTTP ${res.status}: ${(await res.text()).slice(0, 300)}`)
}
console.log(`indexnow: submitted, HTTP ${res.status}`)
