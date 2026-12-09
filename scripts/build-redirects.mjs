// Generates public/_redirects (Netlify / Cloudflare Pages format).
// Old blog posts that haven't been migrated 301 to the most relevant new page.
// Rerun after adding posts to src/content/blog: `node scripts/build-redirects.mjs`.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

const kept = new Set(readdirSync('src/content/blog').map((f) => f.replace(/\.md$/, '')));
const slugs = readFileSync('scripts/old-blog-slugs.txt', 'utf8').split('\n').filter(Boolean);

// First matching rule wins; order from most to least specific.
const rules = [
  [/cost|saving-money|value/, '/how-much-does-a-deck-cost-in-utah'],
  [/st-george/, '/service-areas'],
  [/pergola-design|pergolas-design/, '/blog/pergola-design-ideas-for-utah-decks'],
  [/hot-tub|sauna|plunge/, '/blog/hot-tub-cold-plunge-and-sauna-decks'],
  [/balcon/, '/blog/balcony-and-second-story-deck-railing-ideas'],
  [/steel-fram|metal-fram/, '/blog/steel-deck-framing-fortress-evolution'],
  [/drink-rail/, '/design-ideas/railings'],
  [/core-tex|cortex|fastener/, '/design-ideas/design-details'],
  [/ground-screw|footing|foundation/, '/blog/rethinking-deck-foundations-ground-screws-the-modern-alternative-to-concrete-footings'],
  [/spiced-rum|lava-rock|havana-gold|pebble-grey-decking-trex-signature|custom-deck-build-in-lehi|drainage-systems-installed/, '/project-showcase'],
  [/alpine/, '/service-areas/alpine'],
  [/highland/, '/service-areas/highland'],
  [/lehi/, '/service-areas/lehi'],
  [/eagle-mountain/, '/service-areas/eagle-mountain'],
  [/pleasant-grove/, '/service-areas/pleasant-grove'],
  [/provo/, '/service-areas/provo'],
  [/pergola|trellis|shade|covered/, '/pergolas'],
  [/porch|railing|fortress|stairs/, '/porches-railings'],
  [/repair|rebuild|replace|snow|renovation|revamping|winter|safety|maintain|looking-great/, '/deck-replacement'],
  [/wood-vs-composite|composite-decking-vs-wood|materials-last|material-last|decking-materials|ipe|hardwood/, '/blog/wood-vs-composite-performance-in-utahs-weather'],
  [/composite|trex|timber-tech|timbertech|deckorators|azek|pvc|color/, '/composite-decks'],
  [/builder|contractor|licensed|professional|celebrating|20-years|why-tc-decks|what-to-expect/, '/about'],
  [/.*/, '/custom-deck-design-construction'],
];

// Alias hostnames 301 to the primary https://www.tcdecksutah.com so crawlers never
// index a second copy of the site (or an http one) with its own internal links.
// tcdecksutah.com itself is left to Netlify's primary-domain redirect (no loops).
const primary = 'https://www.tcdecksutah.com';
const aliasHosts = [
  'http://utahdeckbuilders.com', 'https://utahdeckbuilders.com',
  'http://www.utahdeckbuilders.com', 'https://www.utahdeckbuilders.com',
  'https://brilliant-heliotrope-ee7437.netlify.app',
];

const lines = [
  '# Other hostnames -> primary domain',
  ...aliasHosts.map((host) => `${host}/*  ${primary}/:splat  301!`),
  '',
  '# Old site pages',
  '/sitemap.xml  /sitemap-0.xml  200',
  '/home/highland  /service-areas/highland  301',
  '/home/orem  /service-areas/orem  301',
  '/photo-gallery  /project-showcase  301',
  '/accessibility-statement  /privacy  301',
  '/cookie-policy  /privacy  301',
  '/about-us  /about  301',
  '/deck-cost-utah  /how-much-does-a-deck-cost-in-utah  301',
  '/pricing  /how-much-does-a-deck-cost-in-utah  301',
  '/deck-pricing  /how-much-does-a-deck-cost-in-utah  301',
  '/estimator  /deck-cost-estimator  301',
  '/deck-estimator  /deck-cost-estimator  301',
  '/deck-calculator  /deck-cost-estimator  301',
  '/deck-cost-calculator  /deck-cost-estimator  301',
  '/owens-corning  /oc-lumber  301',
  '/deck-repair  /deck-replacement  301',
  '/design-ideas/decking-colors  /design-ideas/composite-decking  301',
  '/blog/category/*  /blog  301',
  '/blog/pagination/*  /blog  301',
  '/blog/author/*  /blog  301',
  '/popup-form  /contact  301',
  '',
  '# Short links for the Design & Selection Guide',
  '/guide  /design-ideas  301',
  '/design-guide  /design-ideas  301',
  '/blog/discover-the-top-deck-builder-in-st-george-utah  /service-areas  301',
  '',
  '# Old blog posts (not migrated) -> closest new page',
];
for (const slug of slugs) {
  if (kept.has(slug)) continue;
  const target = rules.find(([re]) => re.test(slug))[1];
  lines.push(`/blog/${slug}  ${target}  301`);
}
writeFileSync('public/_redirects', lines.join('\n') + '\n');
console.log(`${lines.length} lines written`);
