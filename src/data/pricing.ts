// Price ranges for the deck pricing page (/how-much-does-a-deck-cost-in-utah) and its estimator.
// Source: TC Decks' own written proposals (Google Drive) from January 2025 to September 2026, checked
// against completed jobs in QuickBooks. Ranges are the typical spread (roughly the middle 80%), never one
// client's price. Client names never appear here or on the page.
// `quotes` is how many proposals a range is based on. To update: change the numbers and the date below.

export type Range = { low: number; high: number };

const usd = (n: number) => `$${n.toLocaleString('en-US')}`;
export const fmtRange = (r: Range, unit = '') => (r.low === r.high ? `${usd(r.low)}${unit}` : `${usd(r.low)}–${usd(r.high)}${unit}`);

// What the headline numbers are based on.
export const basis = {
  proposals: 42,
  from: 'January 2025',
  to: 'September 2026',
  updated: 'December 2026',
};

// Whole-project totals for new decks and tear-out rebuilds (covers and pergolas priced separately).
export const typicalProject: Range = { low: 15000, high: 33000 }; // middle half of the 42 proposals
export const mostProjects: Range = { low: 11000, high: 45000 }; // 8 in 10 proposals
export const smallestProject: Range = { low: 6000, high: 10000 }; // small decks and landings

// The cost table, modeled on "Item / Typical cost / What affects the price".
export type CostRow = { item: string; range: Range; unit: string; affects: string; quotes: number; group: 'deck' | 'upgrade' | 'addon' | 'cover' };
export const costTable: CostRow[] = [
  { group: 'deck', item: 'New TimberTech deck with Fortress railing and stairs', range: { low: 60, high: 80 }, unit: ' / sq ft', quotes: 27, affects: 'Height, number of stairs, shape, and whether an old deck is torn out first. This is our most common project.' },
  { group: 'deck', item: 'Low deck, no railing needed', range: { low: 50, high: 70 }, unit: ' / sq ft', quotes: 6, affects: 'Size, built-in benches or planters, and cutouts for window wells or a hot tub.' },
  { group: 'deck', item: 'Elevated or second-story deck', range: { low: 70, high: 100 }, unit: ' / sq ft', quotes: 7, affects: 'Post height, bracing, long stair runs and access for equipment.' },
  { group: 'deck', item: 'Deck with cable or glass railing', range: { low: 80, high: 95 }, unit: ' / sq ft', quotes: 2, affects: 'Glass costs more than cable; lit glass and custom fabrication cost the most.' },
  { group: 'upgrade', item: 'Upgrade to TimberTech Harvest, Landmark or Reserve', range: { low: 3, high: 10 }, unit: ' / sq ft added', quotes: 44, affects: 'Collection and color. Smaller decks land at the high end per foot.' },
  { group: 'upgrade', item: 'Upgrade to TimberTech Legacy or Vintage', range: { low: 5, high: 20 }, unit: ' / sq ft added', quotes: 44, affects: 'Collection, board width mix and picture-frame or two-tone borders.' },
  { group: 'upgrade', item: 'Fortress Evolution steel framing', range: { low: 35, high: 42 }, unit: ' / sq ft added', quotes: 3, affects: 'Height and span. Steel replaces wood joists and beams under the whole deck.' },
  { group: 'upgrade', item: 'OC Lumber (Owens Corning) structural framing', range: { low: 13, high: 36 }, unit: ' / sq ft added', quotes: 2, affects: 'Deck size. Rot-proof, fiberglass-reinforced framing; a good fit for pool and hot tub decks.' },
  { group: 'addon', item: 'Fortress FE26 railing added separately', range: { low: 35, high: 50 }, unit: ' / linear ft', quotes: 3, affects: 'Length, number of stair runs and color (Black Sand or white).' },
  { group: 'addon', item: 'Extra stair set or landing', range: { low: 3250, high: 6550 }, unit: '', quotes: 4, affects: 'Height, width and landings. A prefabricated steel spiral stair runs about $8,750.' },
  { group: 'addon', item: 'Low-voltage lighting package', range: { low: 950, high: 1900 }, unit: '', quotes: 40, affects: 'Number of post-cap, stair-riser and recessed lights.' },
  { group: 'addon', item: 'Trex RainEscape under-deck drainage', range: { low: 3000, high: 8300 }, unit: '', quotes: 14, affects: 'Square footage kept dry underneath, plus gutters and downspouts.' },
  { group: 'addon', item: 'Deck skirting', range: { low: 1150, high: 4800 }, unit: '', quotes: 7, affects: 'Perimeter length and access doors.' },
  { group: 'addon', item: 'Post and beam wraps', range: { low: 1650, high: 4800 }, unit: '', quotes: 6, affects: 'Number and height of posts and the finish (Diamond Kote, LP SmartSide, painted).' },
  { group: 'addon', item: 'Old deck tear-out and haul-away (when priced on its own)', range: { low: 500, high: 2500 }, unit: '', quotes: 10, affects: 'Size and height of the old deck. Usually included in our rebuild price.' },
  { group: 'cover', item: 'Aluminum awning cover', range: { low: 5700, high: 21000 }, unit: '', quotes: 3, affects: 'Size and how it attaches to the house.' },
  { group: 'cover', item: 'Wood or timber pergola', range: { low: 16500, high: 22500 }, unit: '', quotes: 5, affects: 'Size, rafter spacing and finish. A Fortress steel pergola ran about $65 / sq ft.' },
  { group: 'cover', item: 'Louvered roof (Sundance)', range: { low: 24500, high: 37500 }, unit: '', quotes: 2, affects: 'Size; works out to about $120–$130 / sq ft covered.' },
  { group: 'cover', item: 'Solid roof cover matched to the house', range: { low: 13000, high: 55000 }, unit: '', quotes: 11, affects: 'Size, metal or shingle roofing, soffit, gutters, and fans or lights. About $75–$150 / sq ft covered.' },
  { group: 'cover', item: 'Built-in outdoor kitchen', range: { low: 5700, high: 11600 }, unit: '', quotes: 2, affects: 'Counter length, stone or cladding, sink and power. Appliances extra.' },
];

// Estimator inputs. Base price per sq ft already includes framing, footings, decking, standard railing and one set of stairs.
// Step-by-step estimator (/deck-cost-estimator and the end of the pricing page).
// Per-sq-ft numbers match costTable; photos are TC Decks builds (base path, no size suffix).
export const estimator = {
  sizes: [
    { id: 's', label: 'Small', note: '150–250 sq ft, about 12 × 16', area: 200 },
    { id: 'm', label: 'Medium', note: '250–350 sq ft, about 16 × 20', area: 300 },
    { id: 'l', label: 'Family size', note: '350–450 sq ft, about 20 × 20', area: 400 },
    { id: 'xl', label: 'Large', note: '450–550 sq ft, about 20 × 25', area: 500 },
    { id: 'xxl', label: 'Extra large', note: '550+ sq ft', area: 650 },
  ],
  base: [
    { id: 'low', label: 'Low to the ground', note: 'No railing needed', r: { low: 50, high: 70 }, photo: '/images/ideas/picture-frame-border-composite-deck' },
    { id: 'standard', label: 'Standard height', note: 'Railing and a set of stairs', r: { low: 60, high: 80 }, photo: '/images/ideas/gray-composite-deck-black-railing' },
    { id: 'high', label: 'Elevated or second story', note: 'Tall posts, longer stairs', r: { low: 70, high: 100 }, photo: '/images/ideas/steel-frame-second-story-deck' },
  ],
  boards: [
    { id: 'good', label: 'Good', note: 'TimberTech Prime+, Premier, Terrain', r: { low: 0, high: 0 }, photo: '/images/ideas/gray-composite-deck-mountain-view-railing' },
    { id: 'better', label: 'Better', note: 'TimberTech Harvest, Landmark, Reserve', r: { low: 3, high: 10 }, photo: '/images/projects/saratoga-springs-french-white-oak/timbertech-french-white-oak-american-walnut-steps' },
    { id: 'best', label: 'Best', note: 'TimberTech Legacy, Vintage', r: { low: 5, high: 20 }, photo: '/images/projects/highland-legacy-pecan-covered/legacy-pecan-deck-mountain-view-black-railing' },
  ],
  framing: [
    { id: 'wood', label: 'Wood framing', note: 'Pressure-treated, with joist tape', r: { low: 0, high: 0 } },
    { id: 'steel', label: 'Fortress steel framing', note: 'Won’t rot, warp or burn', r: { low: 35, high: 42 } },
  ],
  railing: [
    { id: 'standard', label: 'Fortress aluminum', note: 'Our standard black railing', r: { low: 0, high: 0 }, photo: '/images/ideas/front-deck-black-railing' },
    { id: 'premium', label: 'Cable or glass', note: 'More open view', r: { low: 10, high: 25 }, photo: '/images/ideas/glass-panel-deck-railing-stairs' },
  ],
  covers: [
    { id: 'none', label: 'No cover', note: 'Open to the sky', r: { low: 0, high: 0 }, photo: '' },
    { id: 'pergola', label: 'Wood pergola', note: 'Filtered shade', r: { low: 45, high: 80 }, photo: '/images/ideas/cedar-pergola-composite-deck' },
    { id: 'roof', label: 'Solid roof', note: 'Full shade and rain cover', r: { low: 75, high: 150 }, photo: '/images/ideas/gable-roof-covered-deck-stone-columns' },
    { id: 'louvered', label: 'Louvered roof', note: 'Open or close the slats', r: { low: 120, high: 130 }, photo: '' },
  ],
  coverShare: [
    { id: 'half', label: 'About half the deck', share: 0.5 },
    { id: 'all', label: 'The whole deck', share: 1 },
  ],
  extraStairs: { low: 3250, high: 4900 },
  lighting: { low: 950, high: 1900 },
  drainage: { low: 3000, high: 8300 },
};

// Our own price history: median installed price per sq ft for a standard TimberTech deck with Fortress
// railing in our proposals, by year. Small samples before 2025, so shown with the count.
export const ownTrend = [
  { year: 2023, perSqFt: 62, quotes: 4 },
  { year: 2024, perSqFt: 65, quotes: 3 },
  { year: 2025, perSqFt: 68, quotes: 15 },
  { year: 2026, perSqFt: 70, quotes: 12 },
];

// Wood refinishing (sand, stain, seal) for the lifetime-cost chart. Published industry range, not a TC Decks price.
export const woodRefinishPerSqFt: Range = { low: 2, high: 4 };
export const woodRefinishSource = 'https://www.angi.com/articles/how-much-does-it-cost-stain-deck.htm';

// Photo examples. `range` is what proposals for similar decks have run, not the client's price.
export const examples: { title: string; spec: string; photo: string; alt: string; href: string; range: Range }[] = [
  {
    title: 'Low composite deck with lit stairs',
    spec: 'Lindon. About 300 sq ft, Trex Pebble Grey, composite railing, stair lights.',
    photo: '/images/projects/lindon-trex-pebble-grey/lindon-trex-pebble-grey-deck-stair-lights',
    alt: 'Trex Pebble Grey deck with white fascia and lit stairs in Lindon, Utah',
    href: '/projects/lindon-trex-pebble-grey',
    range: { low: 18000, high: 25000 },
  },
  {
    title: 'Two-level two-tone TimberTech deck',
    spec: 'Saratoga Springs. TimberTech Coconut Husk with a Dark Cocoa border, Fortress railing, small covered corner.',
    photo: '/images/projects/saratoga-springs-dark-cocoa/aerial-timbertech-dark-cocoa-coconut-husk-deck-saratoga-springs',
    alt: 'Aerial view of a TimberTech Dark Cocoa and Coconut Husk deck in Saratoga Springs, Utah',
    href: '/projects/saratoga-springs-dark-cocoa',
    range: { low: 25000, high: 35000 },
  },
  {
    title: 'Second-story deck with metal railing',
    spec: 'Eagle Mountain. About 400 sq ft of composite decking, black aluminum railing, side stairs.',
    photo: '/images/projects/eagle-mountain-second-story/eagle-mountain-second-story-composite-deck',
    alt: 'Second-story composite deck with black railing in Eagle Mountain, Utah',
    href: '/projects/eagle-mountain-second-story',
    range: { low: 28000, high: 40000 },
  },
  {
    title: 'TimberTech deck with a timber pergola',
    spec: 'Santaquin. Two-level TimberTech Pecan deck, rough-sawn wood pergola, wire panel railing.',
    photo: '/images/projects/santaquin-pecan-pergola/santaquin-timbertech-pecan-deck-cedar-pergola',
    alt: 'Two-level TimberTech Pecan deck with a natural wood pergola in Santaquin, Utah',
    href: '/projects/santaquin-pecan-pergola',
    range: { low: 35000, high: 47000 },
  },
  {
    title: 'Covered deck with privacy railing and lighting',
    spec: 'South Jordan. Covered second-story deck, black privacy panels, fiber optic lighting.',
    photo: '/images/projects/south-jordan-fiber-optic-privacy/privacy-railing-turquoise-accent-lights',
    alt: 'Covered second-story deck with black privacy railing and turquoise stair lights in South Jordan, Utah',
    href: '/projects/south-jordan-fiber-optic-privacy',
    range: { low: 55000, high: 85000 },
  },
  {
    title: 'Parade of Homes showpiece',
    spec: 'Saratoga Springs. Large second-story TimberTech Tiger Wood deck, custom fabricated railing, covered patio below.',
    photo: '/images/projects/parade-of-homes-tiger-wood/parade-of-homes-timbertech-tiger-wood-deck-saratoga-springs',
    alt: 'Parade of Homes deck in TimberTech Tiger Wood across the back of a Utah home',
    href: '/projects/parade-of-homes-tiger-wood',
    range: { low: 60000, high: 90000 },
  },
];

// Published industry data (not TC Decks prices): Remodeling / JLC "Cost vs. Value" report,
// Salt Lake City market, for a 16 x 20 ft deck addition. 2021 and 2022 city pages weren't available.
export const costVsValueSource = 'https://www.jlconline.com/cost-vs-value/2025/mountain/salt-lake-city-ut/';
export const costVsValue = [
  { year: 2019, composite: 18184, wood: 13612, compositeRecouped: 76.2, woodRecouped: 80.5 },
  { year: 2020, composite: 18534, wood: 14419, compositeRecouped: 35.8, woodRecouped: 45.1 },
  { year: 2023, composite: 26265, wood: 17737, compositeRecouped: 45.1, woodRecouped: 60.8 },
  { year: 2024, composite: 23978, wood: 17175, compositeRecouped: 71.4, woodRecouped: 77.2 },
  { year: 2025, composite: 25324, wood: 18503, compositeRecouped: 39.6, woodRecouped: 52.2 },
];
export const costVsValueNational2025 = { composite: 25096, wood: 18263, compositeRecouped: 88.5, woodRecouped: 94.9 };
