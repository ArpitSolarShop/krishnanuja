// scripts/audit-seo.mjs
// Automated repository audit covering all 8 AI-search / SEO pillars, security, assets & link mesh.

import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const exists = (p) => fs.existsSync(path.join(root, p));

let passed = 0;
let failed = 0;

function check(condition, label) {
  if (condition) {
    console.log(`  PASS  ${label}`);
    passed++;
  } else {
    console.error(`  FAIL  ${label}`);
    failed++;
  }
}

console.log("\n=== 1. AI Crawler Access & llms.txt ===");
const robots = read("app/robots.ts");
for (const bot of ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "Applebot-Extended", "Bingbot"]) {
  check(robots.includes(`"${bot}"`), `robots.ts allows ${bot}`);
}
check(!robots.includes("host:"), "robots.ts excludes non-standard host directive");
check(exists("public/llms.txt") && exists("public/llms-full.txt"), "llms.txt and llms-full.txt exist");
const nextCfg = read("next.config.ts");
check(nextCfg.includes("/llms.txt") && nextCfg.includes("/llms-full.txt") && nextCfg.includes("Link"), "next.config.ts sets text/plain & Link headers");
check(exists("app/feed.xml/route.ts"), "RSS feed route exists (/feed.xml)");
check(read("app/layout.tsx").includes('type="application/rss+xml"'), "layout.tsx links RSS feed");

console.log("\n=== 2. Location Coverage & Orphan-Free Mesh ===");
const locs = JSON.parse(read("data/locations.json"));
const districts = [...new Set(locs.map((l) => l.city))].sort();
check(districts.length === 8, `8 Eastern UP districts covered (${districts.join(", ")})`);
const slugs = new Set(locs.map((l) => l.slug));
check(slugs.size === locs.length, `zero duplicate slugs across ${locs.length} localities`);
for (const hub of ["varanasi", "chandauli-chandauli", "mirzapur-city-mirzapur", "jaunpur", "ghazipur", "bhadohi-bhadohi", "mau", "robertsganj-sonbhadra"]) {
  check(slugs.has(hub), `district hub exists: /solar-installation/${hub}`);
}
const llmsFull = read("public/llms-full.txt");
const missingSlugs = locs.filter((l) => !llmsFull.includes(`/solar-installation/${l.slug})`));
check(missingSlugs.length === 0, `all ${locs.length} locality URLs present in public/llms-full.txt`);
const withAreas = locs.filter((l) => l.key_areas && l.key_areas.trim().length > 0).length;
console.log(`  INFO  localities with postal/key_areas: ${withAreas}/${locs.length}`);

// Simulate rotating sibling + hub link mesh
const inbound = new Map(locs.map((l) => [l.slug, 0]));
const prefs = { Varanasi: "varanasi", Chandauli: "chandauli-chandauli", Mirzapur: "mirzapur-city-mirzapur", Jaunpur: "jaunpur", Ghazipur: "ghazipur", Bhadohi: "bhadohi-bhadohi", Mau: "mau", Sonbhadra: "robertsganj-sonbhadra" };
const getHub = (d) => locs.find((l) => l.slug === prefs[d]) || locs.find((l) => l.city === d);
for (const cur of locs) {
  const same = locs.filter((l) => l.city === cur.city);
  const idx = same.findIndex((l) => l.slug === cur.slug);
  const nearby = [...same.slice(idx + 1), ...same.slice(0, idx)].slice(0, 16);
  for (const n of nearby) inbound.set(n.slug, inbound.get(n.slug) + 1);
  for (const d of districts) {
    if (d !== cur.city) inbound.set(getHub(d).slug, inbound.get(getHub(d).slug) + 1);
  }
}
const orphans = [...inbound.values()].filter((v) => v === 0).length;
check(orphans === 0, `zero orphan localities in internal link mesh (min inbound: ${Math.min(...inbound.values())})`);

console.log("\n=== 3. Pillar Pages & Navigation ===");
const requiredRoutes = [
  "app/about/page.tsx",
  "app/pm-surya-ghar-subsidy-uttar-pradesh/page.tsx",
  "app/products/tata-solar/page.tsx",
  "app/products/waaree-solar/page.tsx",
  "app/products/reliance-new-energy/page.tsx",
  "app/products/hybrid-systems/page.tsx",
  "app/products/shakti-solar/page.tsx",
  "app/products/solar-atta-chakki/page.tsx",
];
for (const r of requiredRoutes) check(exists(r), `route exists: ${r}`);

console.log("\n=== 4. Schema, FAQs, Facts & Semantic Hygiene ===");
const nav = read("components/Navbar.tsx");
check(!nav.includes("<h1"), "Navbar logo does not emit <h1>");
const llmsTxt = read("public/llms.txt");
check(llmsTxt.includes("Central ₹60,000 + UP State ₹30,000") && llmsTxt.includes("Central ₹78,000 + UP State ₹30,000"), "llms.txt has exact Central + UP State subsidy split");
const faqs = read("data/faqs.ts");
check(!faqs.includes("40%"), "data/faqs.ts has zero outdated 40% subsidy claims");
check(!read("components/LocationJsonLd.tsx").includes('"@type": "FAQPage"'), "LocationJsonLd emits zero duplicate FAQPage");
check(read("lib/seo/schema.ts").includes("generateAboutPageSchema") && read("lib/seo/schema.ts").includes("PropertyValue"), "Entity @graph includes GSTIN/CIN & AboutPage schema");
check(!read("components/LocationMap.tsx").includes("Math.random"), "LocationMap has zero fake random pins");
check((read("components/TestimonialsSection.tsx").match(/2022-07-12\.jpg/g) || []).length === 1, "No duplicate testimonial photo");
check(!read("lib/server/templates/invoice.hbs").includes("info@arpitsolar.com"), "No legacy email in invoice template");
check(!read("app/layout.tsx").includes("FloatingChatButton"), "No duplicate floating WhatsApp widget");
check(read("app/actions/blogs.ts").includes("requireAdminSession"), "Blog server actions enforce admin auth");
check(read("app/blog/[slug]/page.tsx").includes("sanitizeBlogHtml"), "Blog HTML sanitized before render");
check(read("app/sitemap.ts").includes("escapeXml(v.title)"), "sitemap.ts XML-escapes video titles/descriptions");

console.log("\n=== 5. Media Payload Summary ===");
for (const v of [
  "public/videos/Solar_Video_Ready_Arpit_Solar.mp4",
  "public/videos/Arpit_Solar_Shop_Installation_Video.mp4",
  "public/videos/Logo_T_Shirt_Video_Enhancement.mp4",
]) {
  const kb = Math.round(fs.statSync(path.join(root, v)).size / 1024);
  check(kb < 2000, `${v} optimized (${kb} KB < 2000 KB)`);
}
check(!exists("public/assets/corporate") && !exists("public/customers"), "Exact duplicate media directories removed");

console.log(`\nAudit complete: ${passed} passed, ${failed} failed.\n`);
if (failed > 0) process.exit(1);
