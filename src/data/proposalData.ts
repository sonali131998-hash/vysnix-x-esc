export type PillarKey = 'acquire' | 'convert' | 'retain' | 'expand';

export interface OpportunityPillar {
  key: PillarKey;
  index: string;
  title: string;
  tagline: string;
  thesis: string;
  auditPreserve: string;
  auditFix: string;
  keyAction: string;
}

export interface GrowthStrategyItem {
  id: string;
  index: string;
  title: string;
  pillar: PillarKey;
  pillarLabel: string;
  auditNote: string;
  what: string;
  why: string;
  how: string;
  measurement: string;
}

export interface CorporateOffering {
  id: string;
  index: string;
  title: string;
  summary: string;
  commercialHook: string;
}

export interface CorporateJourneyStep {
  id: string;
  step: string;
  title: string;
  summary: string;
  detail: string;
  attributionNote: string;
}

export interface NewOpportunityItem {
  id: string;
  index: string;
  title: string;
  category: 'experiential' | 'retention' | 'community';
  categoryLabel: string;
  summary: string;
  hook: string;
  execution: string;
  expectedImpact: string;
}

export interface ChristmasElement {
  id: string;
  title: string;
  classification: 'proposed' | 'existing' | 'experience';
  classificationLabel: string;
  summary: string;
  detail: string;
  commercialPurpose: string;
}

export interface ChristmasDayMilestone {
  date: string;
  phase: string;
  title: string;
  focus: string;
  deliverables: string[];
}

export interface PaidMediaChannel {
  id: string;
  name: string;
  budget: number;
  sharePercent: number;
  objective: string;
  audience: string;
  formats: string;
  funnelRole: string;
}

export interface RoadmapPhase {
  id: string;
  window: string;
  title: string;
  subtitle: string;
  focus: string;
  deliverables: string[];
  milestoneGate: string;
}

export interface KpiIndicator {
  id: string;
  title: string;
  pillar: string;
  sourceGroup: 'pos' | 'qr-corporate' | 'paid-media';
  sourceLabel: string;
  definition: string;
  attributionMethod: string;
  cadence: string;
}

export const IMAGES = {
  hero: '/src/assets/images/hero_esc_coffee_pastry_1797153608031.jpg',
  corporate: '/src/assets/images/corp_esc_company_cups_1797153609055.jpg',
  coffeeFlight: '/src/assets/images/opportunities_coffee_flight_1797153610056.jpg',
  deliSpread: '/src/assets/images/opportunities_deli_spread_1797153609040.jpg',
  christmas: '/src/assets/images/christmas_esc_escape_1797153610055.jpg',
  bandraExterior: '/src/assets/images/bandra_cafe_exterior_1797153611251.jpg',
};

export const STRATEGY_AUDIT_HIGHLIGHTS = [
  {
    label: 'Strong Foundation Preserved',
    detail: 'Menu-led visuals, Bandra hyper-local targeting, and creator sampling stay core to acquisition.',
  },
  {
    label: 'Weakness Addressed: Attribution Gap',
    detail: 'Replaces untraceable awareness posts with QR-coded cups, smart receipts, and POS tagging.',
  },
  {
    label: 'Weakness Addressed: Single-Channel Reliance',
    detail: 'Adds B2B ESC × Company office supply so weekday mornings generate predictable volume.',
  },
  {
    label: 'Weakness Addressed: Retention Leakage',
    detail: 'Introduces ESC Work Club, Secret Menu, and digital loyalty to capture second-visit frequency.',
  },
];

export const OPPORTUNITY_PILLARS: OpportunityPillar[] = [
  {
    key: 'acquire',
    index: '01',
    title: 'ACQUIRE',
    tagline: 'Attract new customers.',
    thesis:
      'Turn Bandra footfall, local search intent, and signature product visuals into first-time walk-ins and discovery orders.',
    auditPreserve: 'Preserves strong Bandra neighbourhood positioning and hero deli/coffee photography.',
    auditFix: 'Fixes wasted broad-Mumbai ad reach by locking paid discovery to high-density 2–3 km pockets.',
    keyAction: 'Google Local Search + Hyper-local Meta Discovery + Creator Sampling',
  },
  {
    key: 'convert',
    index: '02',
    title: 'CONVERT',
    tagline: 'Turn interest into purchases and visits.',
    thesis:
      'Eliminate friction between seeing an ESC brew online and ordering in-store through clear pairings, flight tastings, and intent retargeting.',
    auditPreserve: 'Keeps signature deli pairings and seasonal hero drinks at the centre of menu storytelling.',
    auditFix: 'Fixes passive social feeds by linking retargeting creative directly to time-of-day visit triggers.',
    keyAction: 'Menu-Led Product Campaigns + Conversion Retargeting + Coffee Flights',
  },
  {
    key: 'retain',
    index: '03',
    title: 'RETAIN',
    tagline: 'Build repeat customer behaviour.',
    thesis:
      'Shift ESC from occasional weekend treats to an embedded daily ritual via smart receipts, work clubs, and structured loyalty.',
    auditPreserve: 'Builds on authentic barista hospitality and warm neighbourhood regulars.',
    auditFix: 'Fixes the missing CRM loop—currently no structured post-visit mechanism brings first-timers back.',
    keyAction: 'Smart Receipt Marketing + Digital Loyalty + ESC Work Club',
  },
  {
    key: 'expand',
    index: '04',
    title: 'EXPAND',
    tagline: 'Create new revenue channels.',
    thesis:
      'Break revenue out of finite café seating capacity through corporate office coffee supply, local brand collaborations, and festive gifting.',
    auditPreserve: 'Extends ESC’s craft quality and deli credibility into new physical contexts.',
    auditFix: 'Fixes weekend seat-cap ceilings by monetising weekday B2B offices, workshops, and hampers.',
    keyAction: 'ESC × Company + Beyond Four Walls + Festive Gifting',
  },
];

export const GROWTH_STRATEGIES: GrowthStrategyItem[] = [
  {
    id: 'menu-led',
    index: '01',
    title: 'Menu-Led Product Acquisition',
    pillar: 'acquire',
    pillarLabel: 'Acquire · Convert',
    auditNote: 'Preserved & sharpened with morning/afternoon pairing bundles.',
    what: 'Heroing high-margin, visually distinct deli sandwiches, croissants, and signature brews in short-form editorial ads and Google Menu highlights.',
    why: 'Generic "visit our café" ads underperform; hungry Bandra diners convert on specific cravings—a flaky croissant or iced specialty pour at 10:30 AM.',
    how: 'Pair each hero beverage with a deli plate in 6-second vertical reels and carousel cards served by daypart (breakfast 8–11 AM, afternoon pick-me-up 3–6 PM).',
    measurement: 'Proposed indicator: Product-specific offer redemptions, AOV lift on featured bundles, and Meta cost-per-store-visit intent.',
  },
  {
    id: 'google-local',
    index: '02',
    title: 'Google Local Search',
    pillar: 'acquire',
    pillarLabel: 'Acquire',
    auditNote: 'Upgraded from static listing to high-intent keyword & menu capture.',
    what: 'Dominating "specialty coffee near me", "best croissants Bandra", and "work-friendly café Bandra" across Google Maps and Local Search.',
    why: 'High-intent searchers are already in the neighbourhood ready to spend within 30 minutes—requiring zero educational friction.',
    how: 'Weekly Google Business Profile updates, structured menu categories, high-resolution geotagged photography, review velocity workflows, and ₹4,000 exact-match local Search ads.',
    measurement: 'Proposed indicator: Google Maps direction taps, website/menu clicks, call volume, and branded vs. non-branded search impressions.',
  },
  {
    id: 'bandra-neighbourhood',
    index: '03',
    title: 'Bandra Neighbourhood Acquisition',
    pillar: 'acquire',
    pillarLabel: 'Acquire',
    auditNote: 'Core strength tightened from city-wide awareness to 3 km radius precision.',
    what: 'Hyper-local awareness and physical-to-digital touchpoints across Pali Hill, Carter Road, Chapel Road, and Linking Road residential & studio pockets.',
    why: 'Specialty coffee frequency depends on proximity. Winning a regular 800 metres away compounds higher lifetime value than one-off cross-town visitors.',
    how: '3 km geofenced Meta discovery ads, neighbourhood gym/pilates/studio cross-drops, and morning walk-by chalkboard hooks.',
    measurement: 'Proposed indicator: New paying customers originating within 3 km and neighbourhood partner voucher redemption rate.',
  },
  {
    id: 'product-launch-lab',
    index: '04',
    title: 'Product Launch Laboratory',
    pillar: 'convert',
    pillarLabel: 'Convert · Expand',
    auditNote: 'Formalises ad-hoc specials into a repeatable 4-week test-and-scale engine.',
    what: 'A structured monthly micro-drop system testing limited-edition drinks and deli specials before committing permanent menu space.',
    why: 'Scarcity creates social urgency and repeat reasons to visit while protecting kitchen inventory from slow-moving SKUs.',
    how: 'Launch 1–2 seasonal test items per cycle with tasting notes, creator early previews, and QR feedback cards at the counter.',
    measurement: 'Proposed indicator: Sell-through velocity, repeat order rate on test SKU, and gross profit contribution per drop.',
  },
  {
    id: 'content-to-ads',
    index: '05',
    title: 'Customer Content-to-Ads',
    pillar: 'convert',
    pillarLabel: 'Convert',
    auditNote: 'Solves creative fatigue by turning organic guest stories into paid social proof.',
    what: 'Systematically licensing and amplifying authentic customer café moments, pour shots, and table spreads into paid Meta creative.',
    why: 'Editorial studio ads build prestige, while real patron POV videos outperform polished brand ads on social trust and click-through efficiency.',
    how: 'Curate tagged stories weekly, secure creator usage permissions with a complimentary coffee/deli credit, and run A/B creative tests.',
    measurement: 'Proposed indicator: Thumb-stop rate, CTR vs. studio creative benchmark, and CAC reduction in Meta ad sets.',
  },
  {
    id: 'customer-intelligence',
    index: '06',
    title: 'Customer Intelligence & Retention',
    pillar: 'retain',
    pillarLabel: 'Retain',
    auditNote: 'Critical audit fix: closes the blind spot on customer repeat behaviour.',
    what: 'Capturing opted-in guest preferences (coffee style, visit time, dietary preference) at Wi-Fi, receipt, or loyalty touchpoints.',
    why: 'Without first-party customer data, every visit has to be re-bought via paid ads. Owned intelligence drops repeat acquisition cost toward zero.',
    how: 'Lightweight POS-linked phone/WhatsApp opt-in via smart receipt QR and Wi-Fi landing page, segmenting morning commuters vs. weekend brunchers.',
    measurement: 'Proposed indicator: Opt-in capture rate per 100 bills, 30-day repeat purchase rate, and segmented offer conversion.',
  },
  {
    id: 'creator-network',
    index: '07',
    title: 'Creator Acquisition Network',
    pillar: 'acquire',
    pillarLabel: 'Acquire',
    auditNote: 'Refocused from vanity mega-influencers to Bandra micro-creators with real local reach.',
    what: 'An ongoing roster of Mumbai food curators, designers, stylists, and Bandra creatives invited for hosted tasting sessions and product drops.',
    why: 'Peers trust taste-makers who genuinely frequent Bandra cafés; micro-creators drive higher local footfall per rupee than macro celebrity posts.',
    how: 'Monthly curated tasting tables (4–6 creators) paired with unique trackable tasting codes or Secret Menu unlocks for their audience.',
    measurement: 'Proposed indicator: Trackable tasting-code redemptions, saves/shares ratio, and incremental weekday footfall lift.',
  },
  {
    id: 'conversion-retargeting',
    index: '08',
    title: 'Conversion Retargeting',
    pillar: 'convert',
    pillarLabel: 'Convert',
    auditNote: 'Dedicated ₹2,000 retargeting ring-fence prevents leaking warm prospects.',
    what: 'Warm-audience ad sequences served exclusively to Instagram engagers, video viewers (50%+), and website/menu visitors.',
    why: 'Most café buyers notice a brand 3–4 times before visiting. Retargeting converts passive scrollers with a concrete invitation.',
    how: 'Serve time-sensitive triggers ("Your afternoon iced brew & croissant wait in Bandra" / Christmas Escape drops) to 30-day warm pools.',
    measurement: 'Proposed indicator: Retargeting frequency cap health, offer link clicks, and campaign-attributed revenue.',
  },
  {
    id: 'weather-occasion',
    index: '09',
    title: 'Weather & Occasion-Led Campaigns',
    pillar: 'expand',
    pillarLabel: 'Convert · Expand',
    auditNote: 'Turnkey agility for Mumbai monsoon rain, winter mornings, and festive weekends.',
    what: 'Dynamic campaign triggers synced to Mumbai weather shifts (monsoon comfort pours, humid heat iced tonics) and calendar moments.',
    why: 'Cravings shift instantaneously with rain or cool December evenings; agile creative feels hyper-relevant rather than scheduled.',
    how: 'Pre-built modular ad & story templates for Rainy-Day Comfort, Sunny Cold Brew, and Festive Evenings deployed within hours of conditions.',
    measurement: 'Proposed indicator: Day-of-trigger beverage category mix shift and engagement lift over baseline posts.',
  },
];

export const CORPORATE_OFFERINGS: CorporateOffering[] = [
  {
    id: 'co-branded-cups',
    index: '01',
    title: 'Co-Branded Cups',
    summary: 'Custom dual-branded sleeves featuring ESC × Partner mark for studio launches, client days, and agency mornings.',
    commercialHook: 'Turns every employee’s desk into an unmissable brand billboard across Bandra & BKC.',
  },
  {
    id: 'partner-qr',
    index: '02',
    title: 'Partner-Specific QR Codes',
    summary: 'Unique QR codes printed on sleeves and box inserts granting that office team a trackable first-visit café perk.',
    commercialHook: 'Directly attributes which corporate account converts B2B tasters into weekend B2C diners.',
  },
  {
    id: 'corporate-packages',
    index: '03',
    title: 'Corporate Coffee Packages',
    summary: 'Insulated batch brew flasks, iced coffee bottles, and espresso-bar drops calibrated for 10 to 60+ person teams.',
    commercialHook: 'Higher ticket size per dispatch with predictable batch kitchen prep.',
  },
  {
    id: 'meeting-snack',
    index: '04',
    title: 'Meeting & Snack Packages',
    summary: 'Curated boxes pairing signature deli focaccia melts, croissants, and single-origin pours for boardroom pitches.',
    commercialHook: 'Positions ESC as the default hospitality standard for Mumbai creative & boutique firms.',
  },
  {
    id: 'recurring-plans',
    index: '05',
    title: 'Recurring Office Coffee Plans',
    summary: 'Weekly or bi-weekly standing coffee & pastry subscriptions billed monthly to nearby offices and coworking hubs.',
    commercialHook: 'Smooths weekday morning utilization and builds locked-in recurring revenue.',
  },
  {
    id: 'corp-christmas-drop',
    index: '06',
    title: 'Corporate Christmas Coffee Drops',
    summary: 'Limited-edition December office tasting drops & festive deli hampers designed for year-end team celebrations.',
    commercialHook: 'Captures Q4 corporate gifting budgets while seeding holiday café visits.',
  },
];

export const CORPORATE_JOURNEY: CorporateJourneyStep[] = [
  {
    id: 'partner',
    step: '01',
    title: 'PARTNER',
    summary: 'Onboard nearby agencies, studios, clinics & coworking hubs.',
    detail:
      'Target boutique offices, creative agencies, production houses, and coworking spaces within 15 minutes of ESC Bandra with a tailored sample tasting tray for office managers and founders.',
    attributionNote: 'Assigns a dedicated account profile & partner slug.',
  },
  {
    id: 'supply',
    step: '02',
    title: 'SUPPLY',
    summary: 'Deliver scheduled coffee flasks, meeting boxes & co-branded cups.',
    detail:
      'Dispatch temperature-held specialty coffee flasks and deli snack boxes on recurring schedules or pitch-day orders, wrapped in clean ESC × Company sleeves.',
    attributionNote: 'Logs corporate batch order value & recurring cadence.',
  },
  {
    id: 'discover',
    step: '03',
    title: 'DISCOVER',
    summary: 'Employees taste ESC at work and scan the sleeve QR.',
    detail:
      'Each team member experiences ESC quality in their office without needing to commute first—prompted by a tactile sleeve note and partner-specific QR invite.',
    attributionNote: 'Captures QR scans by company & time-of-day interest.',
  },
  {
    id: 'convert',
    step: '04',
    title: 'CONVERT',
    summary: 'Office tasters become weekend & weekday café regulars.',
    detail:
      'Scanning the QR unlocks a complimentary pastry pairing or Work Club pass on their first in-store visit, converting one B2B client into dozens of individual B2C patrons.',
    attributionNote: 'Measures B2B-to-B2C individual customer conversion at POS.',
  },
];

export const NEW_OPPORTUNITIES: NewOpportunityItem[] = [
  {
    id: 'local-collabs',
    index: '01',
    title: 'ESC × Local Brand Collaborations',
    category: 'community',
    categoryLabel: 'Community & Brand',
    summary: 'Co-created limited drinks or weekend pop-ups with Bandra fashion boutiques, florists, ceramics studios, and pilates clubs.',
    hook: 'Cross-pollinates high-affinity audiences at zero paid media cost.',
    execution: 'Co-hosted Sunday morning pop-up bar + shared limited-run brew named after the partner studio.',
    expectedImpact: 'New local customer acquisition from adjacent lifestyle tribes.',
  },
  {
    id: 'coffee-flight',
    index: '02',
    title: 'Coffee Flight Experience',
    category: 'experiential',
    categoryLabel: 'Experiential & In-Café',
    summary: 'A guided 3-pour tasting board (e.g. cold brew, espresso tonic, pour-over) served with tasting notes and a bite-size pastry.',
    hook: 'Elevates average order value while turning coffee curiosity into an interactive ritual.',
    execution: 'Available during afternoon windows (2–6 PM) to boost off-peak seat productivity.',
    expectedImpact: 'Higher afternoon AOV and high organic photo sharing.',
  },
  {
    id: 'work-club',
    index: '03',
    title: 'ESC Work Club',
    category: 'retention',
    categoryLabel: 'Retention & Loyalty',
    summary: 'Structured weekday morning/afternoon work passes bundling reliable Wi-Fi, power-outlet seating, refill perks, and deli lunch credits.',
    hook: 'Converts solo laptop lingerers into predictable high-margin weekday regulars.',
    execution: 'Weekly or monthly Work Club pass redeemable Tuesday–Friday during non-peak dining windows.',
    expectedImpact: 'Weekday seat yield lift and recurring prepaid cashflow.',
  },
  {
    id: 'cup-that-talks',
    index: '04',
    title: 'The Cup That Talks',
    category: 'community',
    categoryLabel: 'Community & Brand',
    summary: 'Rotating takeaway cup sleeves featuring Bandra micro-stories, morning prompts, or QR-unlocked audio playlists and secret perks.',
    hook: 'Turns every street-walk takeaway cup into a shareable conversational artefact.',
    execution: 'Monthly rotating editorial sleeve series with embedded QR landing experience.',
    expectedImpact: 'Organic Instagram Story shares and direct QR traffic.',
  },
  {
    id: 'coffee-workshops',
    index: '05',
    title: 'Coffee Workshops',
    category: 'experiential',
    categoryLabel: 'Experiential & In-Café',
    summary: 'Intimate weekend morning pour-over, latte art, and home-brewing sessions led by ESC baristas for 8–12 guests.',
    hook: 'Positions ESC as Bandra’s specialty coffee authority while monetising quiet early-weekend hours.',
    execution: 'Ticketed 90-minute sessions including beans or a brew guide to take home.',
    expectedImpact: 'Direct ticket revenue plus retail bean/merch attachment.',
  },
  {
    id: 'smart-receipt',
    index: '06',
    title: 'Smart Receipt Marketing',
    category: 'retention',
    categoryLabel: 'Retention & Loyalty',
    summary: 'Dynamic QR codes and tailored return-visit hooks printed on every physical & digital bill.',
    hook: 'Captures the guest at peak satisfaction—right after enjoying their meal—with zero extra hardware.',
    execution: 'Receipt QR grants next-visit deli pairing perk or instant entry into ESC loyalty.',
    expectedImpact: 'Measurable 14-day and 30-day repeat visit acceleration.',
  },
  {
    id: 'secret-menu',
    index: '07',
    title: 'Secret Menu',
    category: 'experiential',
    categoryLabel: 'Experiential & In-Café',
    summary: 'Off-menu barista creations unlocked exclusively via QR clues, loyalty tiers, or creator tasting codes.',
    hook: 'Creates insider belonging and word-of-mouth buzz without bloating the printed menu.',
    execution: '1–2 rotating secret pours per month shared via WhatsApp list and partner sleeves.',
    expectedImpact: 'Drives trackable insider redemptions and repeat discovery.',
  },
  {
    id: 'digital-loyalty',
    index: '08',
    title: 'Digital Loyalty Programme',
    category: 'retention',
    categoryLabel: 'Retention & Loyalty',
    summary: 'Frictionless phone-number or QR-based rewards tracking coffees, deli pairings, and milestone treats—no clunky app download.',
    hook: 'Incentivises the 3rd and 5th visit where permanent café habit formation locks in.',
    execution: 'Instant WhatsApp/wallet pass showing visit progress and birthday/seasonal unlocks.',
    expectedImpact: 'Higher repeat purchase rate and customer lifetime value.',
  },
  {
    id: 'referral-programme',
    index: '09',
    title: 'Customer Referral Programme',
    category: 'retention',
    categoryLabel: 'Retention & Loyalty',
    summary: 'A "Bring a Coffee Date" dual-sided reward where regulars gift a friend a welcome pairing credit and earn one upon redemption.',
    hook: 'Harnesses Bandra word-of-mouth at a far lower CAC than paid impressions.',
    execution: 'Shareable unique referral card inside the loyalty wallet and smart receipt.',
    expectedImpact: 'Lower blended CAC and higher trust new-guest onboarding.',
  },
  {
    id: 'beyond-four-walls',
    index: '10',
    title: 'ESC Beyond Its Four Walls',
    category: 'community',
    categoryLabel: 'Community & Brand',
    summary: 'Extending ESC’s presence to private events, gallery openings, weekend pop-up coffee carts, and curated takeaway packs.',
    hook: 'Decouples brand growth from physical table count inside the Bandra café.',
    execution: 'Modular mobile espresso cart + branded corporate/event catering menu.',
    expectedImpact: 'Incremental high-margin event & off-premise revenue.',
  },
];

export const CHRISTMAS_ELEMENTS: ChristmasElement[] = [
  {
    id: 'festive-coffee',
    title: 'Limited-Edition Festive Coffee',
    classification: 'proposed',
    classificationLabel: 'Proposed Limited-Edition Menu',
    summary: 'A curated December capsule of 2–3 winter specialty brews (e.g. Spiced Hazelnut Mocha, Cinnamon Orange Espresso Tonic).',
    detail: 'Crafted specifically for the Dec 15–25 window with warm aromatics, subtle cocoa/star-anise garnish, and custom holiday cup sleeves.',
    commercialPurpose: 'Creates urgency and seasonal FOMO to drive incremental festive trips.',
  },
  {
    id: 'dessert-pairings',
    title: 'Christmas Dessert Pairings',
    classification: 'existing',
    classificationLabel: 'Existing Menu Pairing + Festive Bundle',
    summary: 'Pairs ESC’s proven existing bakery and pastry favourites alongside a signature holiday Yule ganache slice into curated two-for-one or coffee-plus-pastry sets.',
    detail: 'Protects kitchen operations by leveraging core existing croissants and bakes as high-margin anchors paired with one proposed festive centrepiece.',
    commercialPurpose: 'Lifts ticket size (AOV) without overwhelming prep complexity.',
  },
  {
    id: 'secret-santa',
    title: 'Secret Santa Exchange',
    classification: 'experience',
    classificationLabel: 'Experiential Campaign Activation',
    summary: 'In-café curated gift & coffee note exchange table for Bandra regulars and neighbourhood creatives.',
    detail: 'Guests drop a wrapped mini gift or purchase an ESC coffee-bag voucher to draw another guest’s token on Dec 22–24.',
    commercialPurpose: 'Builds emotional community attachment and organic social buzz.',
  },
  {
    id: 'christmas-passport',
    title: 'Christmas Passport',
    classification: 'experience',
    classificationLabel: 'Experiential Campaign Activation',
    summary: 'A tactile embossed pocket card stamped across 4 festive moments (morning brew, artisanal sandwich lunch, festive pour, gift purchase).',
    detail: 'Completing all 4 stamps between Dec 15 and Dec 25 unlocks a complimentary January treat—bridging holiday traffic into the post-holiday lull.',
    commercialPurpose: 'Directly drives multi-visit retention during December and January.',
  },
  {
    id: 'corp-xmas-drop',
    title: 'Corporate Christmas Coffee Drop',
    classification: 'experience',
    classificationLabel: 'Corporate B2B Activation',
    summary: 'Pre-booked festive coffee & pastry drops delivered to Bandra/BKC offices celebrating year-end wrap-ups.',
    detail: 'Includes holiday co-branded sleeves, star-anise spiced pours, and QR invites for employees’ holiday week visits.',
    commercialPurpose: 'Monetises corporate holiday budgets while seeding 2027 office retainers.',
  },
  {
    id: 'xmas-coffee-dates',
    title: 'Christmas Coffee Dates',
    classification: 'existing',
    classificationLabel: 'Existing Menu Pairing · Date Bundle',
    summary: 'An inviting evening & weekend table ritual pairing two existing signature coffees and a shared deli/pastry plate by warm candlelight.',
    detail: 'Promoted through Meta Local Discovery and Instagram Reels targeting couples and friends catching up before year-end travel.',
    commercialPurpose: 'Fills 5–8 PM twilight seating using existing kitchen inventory.',
  },
  {
    id: 'wish-wall',
    title: 'Christmas Wish Wall',
    classification: 'experience',
    classificationLabel: 'Experiential In-Café Installation',
    summary: 'An understated linen & brass board inside ESC where guests pin handwritten wishes for Bandra, friends, or the new year.',
    detail: 'Select wishes are surprised with complimentary coffee drops from ESC baristas, generating heartfelt Instagram Stories.',
    commercialPurpose: 'Humanises the brand and fuels authentic user-generated content.',
  },
  {
    id: 'gift-cards',
    title: 'ESC Gift Cards',
    classification: 'proposed',
    classificationLabel: 'Proposed Retail & Digital Product',
    summary: 'Tactile foil-stamped physical gift cards and instant WhatsApp/digital vouchers for last-minute festive gifting.',
    detail: 'Sold at the counter and via Instagram DM link in ₹1,000, ₹2,000, and custom denominations with bonus coffee perks.',
    commercialPurpose: 'Locks in upfront cashflow and brings brand-new recipients into ESC in Jan/Feb.',
  },
];

export const CHRISTMAS_TIMELINE: ChristmasDayMilestone[] = [
  {
    date: 'Dec 15 – 16',
    phase: 'Campaign Launch',
    title: 'The Escape Opens & Pre-Orders Live',
    focus: 'Unveil Limited-Edition Festive Coffee, Christmas Passport pickup, Wish Wall installation, and pre-booked office drops.',
    deliverables: [
      'Launch festive menu & existing pastry pairing board in-café',
      'Activate Meta Local Discovery & Retargeting holiday creative',
      'Distribute Christmas Passports on every counter & takeaway order',
    ],
  },
  {
    date: 'Dec 17 – 18',
    phase: 'Early Momentum',
    title: 'Creator Previews & Corporate Drops',
    focus: 'Drive social proof with Bandra creators and dispatch early Corporate Christmas Coffee Drops to nearby studios.',
    deliverables: [
      'Host Bandra creator tasting table for festive pours & pairings',
      'Begin pre-booked office drops with partner QR sleeves',
      'Feature first guest notes from the Christmas Wish Wall',
    ],
  },
  {
    date: 'Dec 19 – 20',
    phase: 'Mid-Campaign Peak',
    title: 'Christmas Coffee Dates & Gift Cards',
    focus: 'Shift afternoon/evening messaging toward two-person Coffee Dates and ESC Gift Cards.',
    deliverables: [
      'Push twilight Candlelight Coffee Date pairing reels',
      'Highlight physical & digital ESC Gift Cards at counter and Stories',
      'Mid-campaign Passport check-in reminder via smart receipt & WhatsApp',
    ],
  },
  {
    date: 'Dec 21 – 22',
    phase: 'Festive Surge',
    title: 'Weekend Rush & Secret Santa Open',
    focus: 'Maximise pre-Christmas ticket size with dessert bundles and open the Secret Santa Exchange box.',
    deliverables: [
      'Open Secret Santa Exchange draw for passport holders & regulars',
      'Final corporate festive hamper dispatches before office closures',
      'Retarget 30-day Instagram engagers with last-minute Gift Card CTA',
    ],
  },
  {
    date: 'Dec 23 – 25',
    phase: 'Grand Finale',
    title: 'Christmas Eve & Day Rituals',
    focus: 'Celebrate community warmth, fulfill Wish Wall surprises, and lock in January return stamps.',
    deliverables: [
      'Grant Surprise Barista Wishes from the Wish Wall',
      'Stamp final Christmas Passports unlocking January return perks',
      'Capture holiday guest content to fuel January retention storytelling',
    ],
  },
];

export const PAID_MEDIA_CHANNELS: PaidMediaChannel[] = [
  {
    id: 'meta-discovery',
    name: 'Meta Local Discovery',
    budget: 8000,
    sharePercent: 40,
    objective: 'Hyper-local footfall & new Bandra awareness',
    audience: '2–3 km radius around ESC Bandra (ages 21–42, coffee/design/fitness interests)',
    formats: 'Short-form Reels & Story carousels featuring morning pastry + pour rituals',
    funnelRole: 'Top-of-Funnel Acquisition',
  },
  {
    id: 'meta-product',
    name: 'Meta Product Campaigns',
    budget: 6000,
    sharePercent: 30,
    objective: 'Menu-specific craving conversion & seasonal drops',
    audience: 'Bandra & adjacent West Mumbai foodies + lookalike engagers',
    formats: 'High-texture product close-ups, Coffee Flight boards & Christmas Escape bundles',
    funnelRole: 'Mid-Funnel Consideration',
  },
  {
    id: 'google-search',
    name: 'Google Search',
    budget: 4000,
    sharePercent: 20,
    objective: 'Capture high-intent immediate café & deli searches',
    audience: 'Active searchers querying "specialty coffee Bandra", "best deli near me", "café to work"',
    formats: 'Search ads + Google Maps Local Actions driving Direction Taps',
    funnelRole: 'High-Intent Capture',
  },
  {
    id: 'retargeting',
    name: 'Conversion Retargeting',
    budget: 2000,
    sharePercent: 10,
    objective: 'Convert warm profile/video engagers into paying guests',
    audience: '30-day Instagram engagers, 50%+ Reel viewers & website/menu visitors',
    formats: 'Direct invitation creative, Secret Menu teasers & festive Gift Card reminders',
    funnelRole: 'Bottom-Funnel Conversion',
  },
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    id: 'days-30',
    window: 'First 30 Days',
    title: 'Audit & Initial Acquisition Campaigns',
    subtitle: 'Foundation, attribution hygiene & immediate Bandra footfall',
    focus: 'Fix measurement blind spots, sharpen menu storytelling, and launch disciplined local ads.',
    deliverables: [
      'Complete digital, Google Business Profile & menu margin audit',
      'Deploy Smart Receipt QR & POS campaign-tag tracking',
      'Launch ₹20,000 structured Meta Local + Google Search media engine',
      'Produce foundational menu-led video & editorial photo creative bank',
      'Prepare ESC × Company corporate kit & co-branded sleeve templates',
    ],
    milestoneGate: 'Attribution tracking live + initial acquisition channels running cleanly.',
  },
  {
    id: 'days-60',
    window: 'Days 31–60',
    title: 'Partnerships & Retention Systems',
    subtitle: 'B2B office outreach, loyalty loop & experiential drops',
    focus: 'Activate corporate coffee supply, customer retention mechanics, and seasonal campaigns.',
    deliverables: [
      'Onboard first cohort of Bandra/BKC offices into ESC × Company supply',
      'Launch Digital Loyalty & Customer Referral Programme via QR/WhatsApp',
      'Roll out Coffee Flight Experience & ESC Work Club weekday passes',
      'Execute Creator Acquisition Network tasting table & Customer Content-to-Ads',
      'Deploy The ESC Christmas Escape (Dec 15–25) or seasonal capsule calendar',
    ],
    milestoneGate: 'Active recurring corporate accounts + first-party retention database compounding.',
  },
  {
    id: 'days-90',
    window: 'Days 61–90',
    title: 'Optimisation & Expansion',
    subtitle: 'Margin scaling, off-premise growth & data-led compounding',
    focus: 'Cut underperforming ad sets, double down on high-margin winners, and scale beyond four walls.',
    deliverables: [
      'Reallocate paid budget toward lowest-CAC creative & highest-AOV menu items',
      'Expand Corporate recurring plans & B2B-to-B2C QR conversion loops',
      'Launch ESC × Local Brand Collaborations & weekend Coffee Workshops',
      'Scale ESC Beyond Its Four Walls mobile cart & private event catering',
      'Deliver full 90-day commercial review across all 8 proposed KPIs',
    ],
    milestoneGate: 'Self-sustaining multi-channel growth ecosystem beyond café seat limits.',
  },
];

export const KPI_INDICATORS: KpiIndicator[] = [
  {
    id: 'new-paying-customers',
    title: 'New Paying Customers',
    pillar: 'Acquire',
    sourceGroup: 'pos',
    sourceLabel: 'POS & QR Onboarding',
    definition: 'Count of first-time unique guests completing a dine-in, takeaway, or direct order.',
    attributionMethod: 'Tracked via first-visit phone/loyalty registration, smart receipt scan, and unique partner QR codes.',
    cadence: 'Weekly review · Proposed tracking indicator',
  },
  {
    id: 'cac',
    title: 'Customer Acquisition Cost',
    pillar: 'Acquire · Efficiency',
    sourceGroup: 'paid-media',
    sourceLabel: 'Paid Media & Sampling',
    definition: 'Total acquisition media spend + creator tasting cost divided by verifiable new paying customers.',
    attributionMethod: 'Meta/Google ad spend matched against tagged offer redemptions and Map-to-visit cohorts.',
    cadence: 'Monthly cohort check · Proposed tracking indicator',
  },
  {
    id: 'aov',
    title: 'Average Order Value',
    pillar: 'Convert',
    sourceGroup: 'pos',
    sourceLabel: 'POS & Menu Mix',
    definition: 'Total gross café revenue divided by total completed transaction tickets.',
    attributionMethod: 'Measured directly via POS ticket reports across dayparts (coffee-only vs. coffee + deli pairings).',
    cadence: 'Weekly daypart view · Proposed tracking indicator',
  },
  {
    id: 'repeat-purchase-rate',
    title: 'Repeat Purchase Rate',
    pillar: 'Retain',
    sourceGroup: 'pos',
    sourceLabel: 'Loyalty & Smart Receipt',
    definition: 'Percentage of captured guests returning for a 2nd+ purchase within 30 and 60 days.',
    attributionMethod: 'Digital loyalty pass check-ins, Work Club redemptions, and phone-linked POS receipts.',
    cadence: '30 / 60-day rolling · Proposed tracking indicator',
  },
  {
    id: 'campaign-revenue',
    title: 'Campaign-Attributed Revenue',
    pillar: 'Convert · Expand',
    sourceGroup: 'paid-media',
    sourceLabel: 'UTM & Promo Codes',
    definition: 'Gross sales directly linked to named campaigns (Christmas Escape, Coffee Flights, Secret Menu, Retargeting).',
    attributionMethod: 'POS promo SKUs, trackable creator codes, and QR-triggered voucher redemptions.',
    cadence: 'Per-campaign sprint · Proposed tracking indicator',
  },
  {
    id: 'corporate-accounts',
    title: 'Corporate Accounts',
    pillar: 'Expand (B2B)',
    sourceGroup: 'qr-corporate',
    sourceLabel: 'ESC × Company Ledger',
    definition: 'Number of active Bandra & BKC offices, agencies, and coworking spaces ordering from ESC.',
    attributionMethod: 'B2B invoice registry and dedicated partner QR account mapping.',
    cadence: 'Bi-weekly pipeline · Proposed tracking indicator',
  },
  {
    id: 'corporate-reorder-rate',
    title: 'Corporate Reorder Rate',
    pillar: 'Retain · Expand',
    sourceGroup: 'qr-corporate',
    sourceLabel: 'B2B Account Cadence',
    definition: 'Share of onboarded corporate partners placing repeat monthly or recurring weekly orders.',
    attributionMethod: 'Tracked per partner account across meeting packages and standing coffee plans.',
    cadence: 'Monthly retention review · Proposed tracking indicator',
  },
  {
    id: 'gross-profit-contribution',
    title: 'Gross Profit Contribution',
    pillar: 'Commercial Health',
    sourceGroup: 'pos',
    sourceLabel: 'POS Margin & Spend',
    definition: 'Net revenue minus cost of goods sold and direct campaign media/discount cost.',
    attributionMethod: 'Combines SKU-level food/beverage margins with ₹20,000 paid media and promo cost ledger.',
    cadence: 'Monthly P&L review · Proposed tracking indicator',
  },
];
