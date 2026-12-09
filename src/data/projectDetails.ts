// Extra facts for each project in projects.ts, used to build one page per project at /projects/<slug>.
// Keep these factual: only what the project summary and photos show. Projects without an entry here
// (for example 'more-builds') stay on the showcase page only.

export type ProjectTag =
  | 'TimberTech'
  | 'Trex'
  | 'Covered decks'
  | 'Second-story'
  | 'Hot tub & sauna'
  | 'Pergolas'
  | 'Lighting'
  | 'Glass & privacy railing'
  | 'Family & kids';

export const projectTags: ProjectTag[] = [
  'TimberTech',
  'Trex',
  'Covered decks',
  'Second-story',
  'Hot tub & sauna',
  'Pergolas',
  'Lighting',
  'Glass & privacy railing',
  'Family & kids',
];

export type ProjectDetail = {
  /** Short headline used for the H1 and cards. */
  name: string;
  /** <title>, 60 characters or fewer. */
  metaTitle: string;
  /** Meta description, 155 characters or fewer. */
  description: string;
  city?: string;
  /** Slug of the matching city page in site.ts, if we have one. */
  citySlug?: string;
  materials: string[];
  features: string[];
  /** Slugs of related service pages. */
  services: string[];
  tags: ProjectTag[];
};

export const projectDetails: Record<string, ProjectDetail> = {
  'pleasant-grove-trex-slide': {
    name: 'Magazine-cover Trex deck with a twisty slide',
    metaTitle: 'Trex Deck with a Slide in Pleasant Grove, UT | TC Decks',
    description: 'A second-story Trex deck in Pleasant Grove with a two-tone border, a twisty tube slide and a hot tub patio below. Featured on the cover of Deck Specialist.',
    city: 'Pleasant Grove', citySlug: 'pleasant-grove',
    materials: ['Trex composite decking, two-tone picture-frame border', 'Railing with white posts and black balusters'],
    features: ['Second-story deck', 'Twisty tube slide to the lawn', 'Long stair run', 'Covered hot tub patio underneath', 'Cover of Deck Specialist magazine, Fall 2021'],
    services: ['trex-decks', 'second-story-decks', 'hot-tub-decks'],
    tags: ['Trex', 'Second-story', 'Hot tub & sauna', 'Family & kids'],
  },
  'sandy-white-railing-second-story': {
    name: 'Second-story deck with white railing over a covered patio',
    metaTitle: 'Second-Story Deck in Sandy, UT | TC Decks',
    description: 'A second-story composite deck in Sandy with white posts, black balusters and a covered patio below, plus a composite stair with black cable railing.',
    city: 'Sandy', citySlug: 'sandy',
    materials: ['Composite decking', 'White posts with black balusters', 'Black cable stair railing'],
    features: ['Second-story deck', 'Covered patio under the deck', 'White wrapped support posts', 'Long stair to the yard'],
    services: ['second-story-decks', 'deck-railings', 'composite-decks'],
    tags: ['Second-story'],
  },
  'provo-decks': {
    name: 'Rooftop deck with geometric white railing, plus more Provo builds',
    metaTitle: 'Rooftop Deck in Provo, UT | TC Decks',
    description: 'A rooftop composite deck on a Provo pool house with custom geometric white railing and Utah Valley views, plus more decks and stairs we built in Provo.',
    city: 'Provo', citySlug: 'provo',
    materials: ['Composite decking', 'Custom white railing in a geometric pattern', 'White posts with black balusters'],
    features: ['Rooftop deck on a pool house', 'Utah Valley views', 'Covered balcony with matching railing', 'Long enclosed composite staircase', 'Step lights'],
    services: ['rooftop-decks', 'pool-decks', 'deck-railings'],
    tags: ['Second-story'],
  },
  'south-jordan-fiber-optic-privacy': {
    name: 'Covered deck with privacy railing and fiber optic lights',
    metaTitle: 'Covered Deck with Privacy Railing, South Jordan | TC Decks',
    description: 'A covered second-story deck in South Jordan with black privacy railing, turquoise accents and fiber optic lights glowing over the hot tub patio below.',
    city: 'South Jordan', citySlug: 'south-jordan',
    materials: ['Composite decking', 'Black privacy railing panels', 'Fiber optic lights in the underside', 'Turquoise accent lights on posts and stairs'],
    features: ['Covered second-story deck', 'Privacy railing', 'Starry-sky fiber optic ceiling over the patio', 'Hot tub patio underneath'],
    services: ['deck-lighting', 'deck-railings', 'covered-decks'],
    tags: ['Covered decks', 'Second-story', 'Lighting', 'Glass & privacy railing', 'Hot tub & sauna'],
  },
  'american-fork-second-story-lit-stairs': {
    name: 'Second-story deck with lit stairs and mountain views',
    metaTitle: 'Second-Story Deck in American Fork, UT | TC Decks',
    description: 'A tall second-story composite deck in American Fork with black aluminum railing, lights in every stair riser and a shaded patio below.',
    city: 'American Fork', citySlug: 'american-fork',
    materials: ['Composite decking', 'Black aluminum railing', 'Riser lights on every step'],
    features: ['Second-story deck', 'Long straight lit stair', 'Lounge area with mountain views', 'Shaded patio underneath'],
    services: ['second-story-decks', 'deck-lighting', 'composite-decks'],
    tags: ['Second-story', 'Lighting'],
  },
  'lehi-covered-deck-fireplace': {
    name: 'Covered deck with an outdoor fireplace',
    metaTitle: 'Covered Deck with a Fireplace in Lehi, UT | TC Decks',
    description: 'A light gray composite deck under a full roof in Lehi, with a stone outdoor fireplace, a contrasting border, cable railing and stairs to the yard.',
    city: 'Lehi', citySlug: 'lehi',
    materials: ['Light gray composite decking with a contrasting border', 'Cable railing and black aluminum railing'],
    features: ['Full roof over the deck', 'Stone outdoor fireplace', 'Grill area', 'Stairs to a landscaped yard'],
    services: ['covered-decks', 'second-story-decks', 'deck-railings'],
    tags: ['Covered decks', 'Second-story'],
  },
  'lehi-american-fork-decks': {
    name: 'More decks in Lehi and American Fork',
    metaTitle: 'Decks in Lehi and American Fork, UT | TC Decks',
    description: 'More TC Decks builds in Lehi and American Fork: a second-story deck with a tube slide and bench, white and black railing, and lit composite stairs.',
    city: 'Lehi', citySlug: 'lehi',
    materials: ['Composite decking', 'White posts with black balusters', 'Riser lights'],
    features: ['Second-story deck with a tube slide', 'Built-in composite bench', 'Lit stairs', 'Composite entry steps'],
    services: ['second-story-decks', 'composite-decks', 'deck-lighting'],
    tags: ['Second-story', 'Family & kids', 'Lighting'],
  },
  'eagle-mountain-second-story': {
    name: 'Second-story deck with valley views',
    metaTitle: 'Second-Story Deck in Eagle Mountain, UT | TC Decks',
    description: 'A second-story composite deck across the back of an Eagle Mountain home, with black aluminum railing, a side stair and room for dining with valley views.',
    city: 'Eagle Mountain', citySlug: 'eagle-mountain',
    materials: ['Composite decking', 'Black aluminum railing'],
    features: ['Second-story deck', 'Long side stair', 'Room for a full dining set', 'Shaded patio underneath'],
    services: ['second-story-decks', 'composite-decks', 'deck-railings'],
    tags: ['Second-story'],
  },
  'eagle-mountain-deck-slide': {
    name: 'Family deck with a slide',
    metaTitle: 'Family Deck with a Slide in Eagle Mountain | TC Decks',
    description: 'A raised composite deck in Eagle Mountain with black aluminum railing, stairs to the yard and a slide straight down to the lawn for the kids.',
    city: 'Eagle Mountain', citySlug: 'eagle-mountain',
    materials: ['Composite decking', 'Black aluminum railing'],
    features: ['Raised deck', 'Slide to the lawn', 'Stairs to the yard'],
    services: ['composite-decks', 'custom-deck-design-construction'],
    tags: ['Family & kids'],
  },
  'pleasant-grove-foothills-french-white-oak': {
    name: 'TimberTech French White Oak with illuminated glass railing',
    metaTitle: 'Glass Railing Deck in Pleasant Grove, UT | TC Decks',
    description: 'A covered TimberTech French White Oak deck in the Pleasant Grove foothills with illuminated IG frameless glass railing, lit stairs and a patio below.',
    city: 'Pleasant Grove', citySlug: 'pleasant-grove',
    materials: ['TimberTech French White Oak with a picture-frame border', 'IG frameless glass railing with an illuminated top edge', 'Black stair railing', 'Riser lights'],
    features: ['Covered second-story deck', 'Glass railing that keeps the view open', 'Lit stairs to the patio', 'Patio under the deck'],
    services: ['timbertech-decks', 'deck-railings', 'deck-lighting', 'covered-decks'],
    tags: ['TimberTech', 'Covered decks', 'Second-story', 'Lighting', 'Glass & privacy railing'],
  },
  'sandy-weathered-teak': {
    name: 'Covered second-story deck in TimberTech Weathered Teak',
    metaTitle: 'TimberTech Weathered Teak Deck in Sandy, UT | TC Decks',
    description: 'A long covered second-story deck in Sandy in TimberTech Weathered Teak, with black aluminum railing and a lit switchback stair to the patio.',
    city: 'Sandy', citySlug: 'sandy',
    materials: ['TimberTech Weathered Teak', 'Black aluminum railing', 'White posts and matching fascia', 'Riser lights'],
    features: ['Covered second-story deck under the roofline', 'Switchback stair with lights in every riser', 'Stairs down to a fire pit patio'],
    services: ['timbertech-decks', 'second-story-decks', 'covered-decks', 'deck-lighting'],
    tags: ['TimberTech', 'Covered decks', 'Second-story', 'Lighting'],
  },
  'lindon-trex-pebble-grey': {
    name: 'Trex Pebble Grey deck with white accents and lighting',
    metaTitle: 'Trex Pebble Grey Deck in Lindon, UT | TC Decks',
    description: 'A low, wide Trex Pebble Grey deck in Lindon with white fascia and risers, Trex railing, and warm lights on the stairs and under the rail.',
    city: 'Lindon', citySlug: 'lindon',
    materials: ['Trex decking in Pebble Grey', 'White fascia and risers', 'Trex composite railing with white posts and black balusters', 'Stair and under-rail lights'],
    features: ['Low, wide deck', 'Angled stairs to the patio', 'Utah Valley views'],
    services: ['trex-decks', 'deck-lighting', 'deck-railings'],
    tags: ['Trex', 'Lighting'],
  },
  'all-woman-build': {
    name: 'The House that She Built: an all-woman Parade of Homes deck',
    metaTitle: 'The House that She Built Deck, Saratoga Springs | TC Decks',
    description: 'Levi’s wife and daughters built this covered back deck for The House that She Built, an all-woman build in the Utah Valley Parade of Homes.',
    city: 'Saratoga Springs', citySlug: 'saratoga-springs',
    materials: ['Deck boards with a picture-framed edge', 'Wide steps to the lawn'],
    features: ['Covered back deck', 'Built by an all-woman crew', 'Utah Valley Parade of Homes'],
    services: ['custom-deck-design-construction', 'covered-decks'],
    tags: ['Covered decks', 'Family & kids'],
  },
  'parade-of-homes-tiger-wood': {
    name: 'Parade of Homes deck in TimberTech Tiger Wood',
    metaTitle: 'TimberTech Tiger Wood Parade of Homes Deck | TC Decks',
    description: 'A Parade of Homes deck in TimberTech Tiger Wood with custom fabricated railing, a long stair to the yard and a covered patio, overlooking Utah Lake.',
    city: 'Saratoga Springs', citySlug: 'saratoga-springs',
    materials: ['TimberTech Tiger Wood', 'Custom fabricated black metal railing'],
    features: ['Second-story deck across the back of the house', 'Long stair run to the yard', 'Covered patio underneath', 'Utah Lake views'],
    services: ['timbertech-decks', 'second-story-decks', 'deck-railings'],
    tags: ['TimberTech', 'Second-story'],
  },
  'santaquin-pecan-pergola': {
    name: 'TimberTech Pecan deck with a natural wood pergola',
    metaTitle: 'TimberTech Pecan Deck with Pergola, Santaquin | TC Decks',
    description: 'A two-level TimberTech Pecan deck in Santaquin with a rough-sawn wood pergola, hog wire railing and a curved cutout around the window well.',
    city: 'Santaquin', citySlug: 'santaquin',
    materials: ['TimberTech Pecan', 'Rough-sawn natural wood pergola', 'Wood-framed hog wire railing'],
    features: ['Two-level deck', 'Pergola shade on the upper level', 'Curved cutout around a window well'],
    services: ['timbertech-decks', 'pergolas', 'second-story-decks'],
    tags: ['TimberTech', 'Pergolas'],
  },
  'sundance-cabin-english-walnut': {
    name: 'Cabin sauna deck in TimberTech English Walnut',
    metaTitle: 'Sauna Deck in Sundance, UT | TC Decks',
    description: 'A Sundance cabin deck for a barrel sauna and hot tub in TimberTech English Walnut, with a curved waterfall bench, privacy screens and recessed lights.',
    city: 'Sundance', citySlug: 'sundance',
    materials: ['TimberTech English Walnut', 'Black privacy screens', 'Recessed deck and bench lights'],
    features: ['Barrel sauna and hot tub deck', 'Curved waterfall bench in one continuous board run', 'Lit path from the cabin'],
    services: ['hot-tub-decks', 'timbertech-decks', 'deck-lighting'],
    tags: ['TimberTech', 'Hot tub & sauna', 'Lighting', 'Glass & privacy railing'],
  },
  'draper-brownstone-slate-gray': {
    name: 'Two-tone TimberTech deck with a built-in bench',
    metaTitle: 'Two-Tone TimberTech Deck in Draper, UT | TC Decks',
    description: 'A raised Draper deck in TimberTech Slate Gray with a Brownstone border, black cable railing and a Brownstone bench built into the rail line.',
    city: 'Draper', citySlug: 'draper',
    materials: ['TimberTech Slate Gray field boards', 'TimberTech Brownstone border, stairs and fascia', 'Black aluminum cable railing'],
    features: ['Raised two-tone deck', 'Built-in bench in the rail line', 'Mountain views'],
    services: ['timbertech-decks', 'deck-railings', 'composite-decks'],
    tags: ['TimberTech'],
  },
  'highland-legacy-pecan-covered': {
    name: 'Covered deck in TimberTech Legacy Pecan',
    metaTitle: 'Covered TimberTech Legacy Deck in Highland, UT | TC Decks',
    description: 'A covered Highland deck in TimberTech Legacy Pecan under a vaulted gable roof with cedar beams, stone columns, recessed lights and black railing.',
    city: 'Highland', citySlug: 'highland',
    materials: ['TimberTech Legacy in Pecan', 'Rough-sawn cedar beams', 'Black metal railing', 'Recessed ceiling lights'],
    features: ['Vaulted gable roof on stone columns', 'Wide run of steps to the yard', 'Mountain views'],
    services: ['covered-decks', 'timbertech-decks', 'deck-lighting'],
    tags: ['TimberTech', 'Covered decks', 'Lighting'],
  },
  'highland-english-walnut-hideaway': {
    name: 'Hot tub retreat with HideAway privacy screens',
    metaTitle: 'Hot Tub Deck with Privacy Screens, Highland | TC Decks',
    description: 'A Highland backyard retreat around two hot tubs, in TimberTech Vintage English Walnut with a timber-frame pavilion, HideAway screens and step lights.',
    city: 'Highland', citySlug: 'highland',
    materials: ['TimberTech Vintage Collection in English Walnut', 'Rough-sawn timber-frame pavilion with a metal roof', 'TimberTech HideAway privacy screens', 'Recessed step and edge lights'],
    features: ['Two hot tub decks', 'Boards scribed to fit boulders', 'Lights on every step'],
    services: ['hot-tub-decks', 'timbertech-decks', 'deck-lighting', 'deck-railings'],
    tags: ['TimberTech', 'Hot tub & sauna', 'Lighting', 'Glass & privacy railing', 'Covered decks'],
  },
  'saratoga-springs-dark-cocoa': {
    name: 'TimberTech Dark Cocoa and Coconut Husk deck',
    metaTitle: 'Two-Tone TimberTech Deck in Saratoga Springs | TC Decks',
    description: 'A two-level Saratoga Springs deck in TimberTech Coconut Husk with a Dark Cocoa border, black Fortress railing and a covered swing corner.',
    city: 'Saratoga Springs', citySlug: 'saratoga-springs',
    materials: ['TimberTech Coconut Husk', 'TimberTech Dark Cocoa border and stair accents', 'Black Fortress railing', 'Metal roof over one corner'],
    features: ['Two-level deck', 'Covered corner with string lights and a porch swing', 'Wide stairs to a fire pit'],
    services: ['timbertech-decks', 'deck-railings', 'covered-decks'],
    tags: ['TimberTech', 'Covered decks'],
  },
  'saratoga-springs-brownstone-covered': {
    name: 'Covered deck in TimberTech Brownstone',
    metaTitle: 'Covered TimberTech Brownstone Deck, Saratoga Springs',
    description: 'A raised Saratoga Springs deck in TimberTech Brownstone under a new shingled roof tied into the house, with white columns and under-rail lights.',
    city: 'Saratoga Springs', citySlug: 'saratoga-springs',
    materials: ['TimberTech Brownstone', 'Shingled roof tied into the house', 'White wrapped columns', 'Under-rail lighting'],
    features: ['Raised covered deck', 'Stairs to the patio', 'Utah Lake views'],
    services: ['covered-decks', 'timbertech-decks', 'deck-lighting'],
    tags: ['TimberTech', 'Covered decks', 'Lighting'],
  },
  'saratoga-springs-french-white-oak': {
    name: 'TimberTech French White Oak and American Walnut steps',
    metaTitle: 'TimberTech French White Oak Deck, Saratoga Springs',
    description: 'A wide, low Saratoga Springs deck in TimberTech French White Oak with an American Walnut border and nosing, white risers and lights in every step.',
    city: 'Saratoga Springs', citySlug: 'saratoga-springs',
    materials: ['TimberTech French White Oak', 'TimberTech American Walnut border and stair nosing', 'White risers', 'Recessed riser lights'],
    features: ['Wide, low deck off the back slider', 'Mitered stair nosing', 'Lights on every step'],
    services: ['timbertech-decks', 'deck-lighting'],
    tags: ['TimberTech', 'Lighting'],
  },
  'new-home-covered-deck': {
    name: 'Covered deck in American Walnut with Fortress railing',
    metaTitle: 'Covered TimberTech American Walnut Deck | TC Decks',
    description: 'A full-length covered second-story deck in TimberTech American Walnut with a timber-framed roof, Fortress steel railing and switchback stairs.',
    materials: ['TimberTech American Walnut with a breaker board', 'Fortress steel railing', 'Timber-framed roof'],
    features: ['Covered second-story deck', 'Switchback stairs', 'Covered patio below', 'New-construction build in Montana'],
    services: ['covered-decks', 'timbertech-decks', 'second-story-decks'],
    tags: ['TimberTech', 'Covered decks', 'Second-story'],
  },
  'covered-deck-roof': {
    name: 'Covered deck with a shingled roof, designed in 3D first',
    metaTitle: 'Covered Deck Roof Designed in 3D | TC Decks',
    description: 'A second-story deck covered with a new wood-framed, shingled roof tied into the house, shown from 3D rendering to framing to finished roof.',
    materials: ['Wood-framed roof tied into the house', 'Shingles to match the house', 'White railing'],
    features: ['3D rendering before the build', 'Roof framing and shingle install', 'Second-story deck and stairs'],
    services: ['covered-decks', 'second-story-decks'],
    tags: ['Covered decks', 'Second-story'],
  },
  'deck-with-slide': {
    name: 'Second-story deck with a spiral slide',
    metaTitle: 'Second-Story Deck with a Spiral Slide | TC Decks',
    description: 'A tall composite deck with white posts and dark balusters, a tube slide to the lawn, solar step lights and a covered hot tub patio below.',
    materials: ['Composite decking', 'White posts with dark balusters', 'Solar step lights'],
    features: ['Second-story deck', 'Tube slide to the lawn', 'Covered hot tub patio underneath'],
    services: ['second-story-decks', 'hot-tub-decks', 'composite-decks'],
    tags: ['Second-story', 'Family & kids', 'Hot tub & sauna'],
  },
  'diagonal-gray-deck': {
    name: 'Gray composite deck with diagonal boards',
    metaTitle: 'Diagonal Gray Composite Deck | TC Decks',
    description: 'Two connected composite deck sections laid on the diagonal with a picture-frame border, black metal railing and wide steps down to the yard.',
    materials: ['Gray composite decking on the diagonal', 'Picture-frame border', 'Black metal railing'],
    features: ['Two connected sections', 'Closer joist spacing for the diagonal pattern', 'Wide steps to the yard'],
    services: ['composite-decks', 'custom-deck-design-construction'],
    tags: [],
  },
  'back-porch-storage': {
    name: 'Back porch with built-in storage',
    metaTitle: 'Back Porch with Under-Deck Storage | TC Decks',
    description: 'A raised back porch with two-tone composite stairs, white vinyl railing and skirted storage underneath behind diagonal-pattern cabinet doors.',
    materials: ['Two-tone composite stairs', 'White vinyl railing', 'Skirting with diagonal-pattern doors'],
    features: ['Raised back porch', 'Storage under the deck'],
    services: ['porches-railings', 'composite-decks'],
    tags: [],
  },
};
