// Brand and association badges shown in the logo strip (src/components/LogoStrip.astro).
// To show an official logo, add the file the brand provides to public/images/brand/partners/
// named <key>.svg, <key>.png or <key>.webp (for example trex-pro.svg). Until a file exists,
// the strip shows a clean text badge instead, so the page never shows a broken image.
export type Partner = { key: string; name: string; badge: string; sub?: string; href: string };

export const partners: Partner[] = [
  { key: 'timbertech-platinum', name: 'TimberTech Platinum Pro', badge: 'TimberTech', sub: 'Platinum Pro', href: '/timbertech-decks' },
  { key: 'trex-pro', name: 'Trex Pro', badge: 'Trex', sub: 'Pro Installer', href: '/trex-decks' },
  { key: 'deckorators', name: 'Deckorators Pro Installer', badge: 'Deckorators', sub: 'Pro Installer', href: '/certified-pro-installer' },
  { key: 'fortress', name: 'Fortress Building Products Pro Installer', badge: 'Fortress', sub: 'Pro Installer', href: '/steel-deck-framing' },
  { key: 'oc-lumber', name: 'Owens Corning OC Lumber Pro Build Team', badge: 'OC Lumber', sub: 'Pro Build Team', href: '/oc-lumber' },
  { key: 'eva-last', name: 'Eva-Last', badge: 'Eva-Last', sub: 'Decking', href: '/composite-decks' },
  { key: 'nadra', name: 'Proud member of NADRA, the North American Deck and Railing Association', badge: 'NADRA', sub: 'Proud Member', href: '/about' },
];
