export type PageRoute =
  | '/'
  | '/development'
  | '/design'
  | '/writing'
  | '/shop'
  | '/all-work'
  | '/my-story'
  | '/contact'
  | `/work/${string}`
  | `/writing/${string}`
  | `/notes/${string}`;

export interface ProjectItem {
  slug: string;
  title: string;
  status: 'Live' | 'In progress' | 'Practice project';
  tier: 'flagship' | 'in-progress' | 'earlier';
  summary: string;
  tools: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  year: string;
  mockupVariant: 'travel-planner' | 'finance-manager' | 'coffee-shop' | 'ecommerce' | 'technova';
  caseStudy?: {
    overview: string;
    goal: string;
    myRole: string;
    toolsDetail: string;
    process: string;
    result: string;
    screenshots: {
      caption: string;
      variant: 'search' | 'itinerary' | 'map' | 'timeline' | 'dashboard' | 'transactions' | 'import';
      imageSrc?: string;
      alt?: string;
    }[];
  };
}

export interface ProductItem {
  id: string;
  title: string;
  subtitle: string;
  price: string;
  status: 'available' | 'coming-soon';
  buttonLabel: string;
  link?: string;
  previewButtonLabel?: string;
  previewLink?: string;
  coverVariant: 'ramadan' | 'adhd' | 'claude' | 'kdp';
  coverImage?: string;
  coverAlt?: string;
  designNote?: string;
}

export interface PoemItem {
  slug: string;
  title: string;
  date: string;
  openingLine: string;
  excerptLines: string[];
  body: string;
}

export type NoteBlock =
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'p'; text: string; emphasis?: boolean }
  | { type: 'ul'; items: { label?: string; text: string }[] }
  | { type: 'links'; items: { label: string; url: string }[] };

export interface NoteItem {
  slug: string;
  title: string;
  date: string;
  subtitle?: string;
  summary: string;
  body: string[];
  blocks?: NoteBlock[];
}

export interface MilestoneItem {
  year: string;
  title: string;
  detail: string;
}

export const STUDIO_INFO = {
  name: 'Junainah Studio',
  founder: 'Mosrika Momin Tuli',
  domain: 'junainahstudio.store',
  email: 'hello@junainahstudio.store',
  threadsUrl: 'https://www.threads.net/@junainah5222',
  threadsHandle: '@junainah5222',
  gumroadUrl: 'https://junainahstudio.gumroad.com',
  githubUrl: 'https://github.com/Tuli5222',
  ventures: {
    name: 'TrendyDealsBD',
    line: 'TrendyDealsBD, home appliances that make daily life easier',
    description:
      'An independent online retail venture curating practical home appliances that make daily routines calmer and easier for households across Bangladesh.',
    url: 'https://trendydealsbd.com',
  },
  flipRoles: [
    'Web Developer',
    'Graphic Designer',
    'Photographer',
    'Poet',
    'Entrepreneur',
  ],
};

export const DOORS = [
  {
    id: 'development',
    route: '/development' as PageRoute,
    title: 'Development',
    plaque: 'DEVELOPMENT',
    color: '#EDE6D8',
    frameColor: '#D6CEBF',
    panelColor: '#DFD7C8',
    services: ['Web apps', 'AI tools', 'Front-end sites'],
    shortList: 'web apps, AI tools, front-end sites',
  },
  {
    id: 'design',
    route: '/design' as PageRoute,
    title: 'Design and Photography',
    plaque: 'DESIGN + PHOTO',
    color: '#8AA08B',
    frameColor: '#768B77',
    panelColor: '#7F9580',
    services: ['Ebook covers', 'Brand identity', 'Templates', 'Photographs'],
    shortList: 'ebook covers, brand identity, photographs',
  },
  {
    id: 'writing',
    route: '/writing' as PageRoute,
    title: 'Writing',
    plaque: 'WRITING',
    color: '#B89B5E',
    frameColor: '#A1864E',
    panelColor: '#AC9055',
    services: ['Poems', 'Notes'],
    shortList: 'poems, notes',
  },
  {
    id: 'shop',
    route: '/shop' as PageRoute,
    title: 'Shop',
    plaque: 'SHOP',
    color: '#8B8F87',
    frameColor: '#777B73',
    panelColor: '#81857D',
    services: ['Ebooks', 'Planners', 'KDP book'],
    shortList: 'ebooks, planners, KDP book',
  },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'ai-travel-planner',
    title: 'AI Travel Planner',
    status: 'Live',
    tier: 'flagship',
    summary:
      'A web app where you enter a destination, budget, and number of days to receive a day-by-day itinerary with interactive map views.',
    tools: ['React', 'TypeScript', 'Express', 'Tailwind CSS', 'Gemini API', 'Leaflet'],
    liveUrl: 'https://ai-travel-planner-eight-chi.vercel.app/',
    githubUrl: 'https://github.com/Tuli5222/ai-travel-planner',
    featured: true,
    year: '2026',
    mockupVariant: 'travel-planner',
    caseStudy: {
      overview:
        'AI Travel Planner is a calm, practical web application built for travelers who want structured plans without wading through dozens of tabs. You enter a destination, budget, trip length, pace (Relaxed, Balanced, or Packed), and optional interests to generate clustered stops with transit times and an interactive map.',
      goal:
        'Most travel planning tools overwhelm visitors with crowded booking widgets or generic text lists. The goal was to design an interface where entering simple preferences returns an actionable, budget-checked itinerary with realistic walking times and map pins within seconds.',
      myRole:
        'I designed and built the entire application from the ground up, including the trip builder form, pace and budget estimation logic, interactive itinerary tweaking, saved trips, and the Leaflet map view.',
      toolsDetail:
        'Built with React 19, TypeScript, Vite, and Tailwind CSS on the front end (with Motion and Lucide icons), backed by an Express server integrating the Google GenAI SDK (Gemini API) for structured itinerary generation, and paired with Leaflet and React Leaflet on OpenStreetMap for clustered route pins.',
      process:
        'Development progressed across four focused stages: setting up the destination/budget/pace form, building the day-by-day itinerary with walking distances and "Why this?" reasoning, integrating interactive Leaflet maps with day filters and place search, and refining local saved trips and responsive layouts.',
      result:
        'Visitors can generate a complete day-by-day itinerary within budget, tweak plans conversationally, lock or reorder stops, switch to a Today companion view, save trips on their device, and inspect every stop on an interactive map.',
      screenshots: [
        {
          caption: 'Trip builder form: destination, budget (USD), days, pace, and interests',
          variant: 'search',
          imageSrc: '/assets/aistudio/image_5f250bbd.png',
          alt: 'AI Travel Planner search form showing New Zealand, $800 budget, 3 days, Balanced pace, and interests input',
        },
        {
          caption: 'Itinerary summary with budget check, conversational tweak bar, and Day 1 overview',
          variant: 'itinerary',
          imageSrc: '/assets/aistudio/image_0db91842.png',
          alt: 'Queenstown, New Zealand 3-day itinerary showing $675 estimate within $800 budget and tweak suggestions',
        },
        {
          caption: 'Interactive OpenStreetMap view with day filters, place search, and numbered route pins',
          variant: 'map',
          imageSrc: '/assets/aistudio/image_cae8a4d2.png',
          alt: 'Interactive Leaflet map of Queenstown showing numbered route stops 1 to 4 and day filter buttons',
        },
        {
          caption: 'Detailed stop timeline with walking times, cost estimates, reasoning, and stop controls',
          variant: 'timeline',
          imageSrc: '/assets/aistudio/image_f0fd01ed.png',
          alt: 'Day 1 stop timeline showing Fergbaker, Queenstown Gardens, The Bathhouse, and Skyline Queenstown with walking times',
        },
      ],
    },
  },
  {
    slug: 'finance-manager',
    title: 'Personal Finance Dashboard',
    status: 'In progress',
    tier: 'in-progress',
    summary:
      'A personal cashflow ledger for tracking income vs. spending, switching between BDT and USD at live FX rates, and importing CSV or bank feed transactions.',
    tools: ['React', 'TypeScript', 'Express', 'Tailwind CSS', 'Recharts'],
    githubUrl: 'https://github.com/Tuli5222/Personal_Finance',
    featured: true,
    year: '2026',
    mockupVariant: 'finance-manager',
    caseStudy: {
      overview:
        'Personal Finance Dashboard is an active studio project focused on making everyday cashflow legible without spreadsheets or visual clutter. It compares monthly income against spending, calculates net savings and savings rate, converts seamlessly between BDT and USD using live exchange rates, and breaks down totals by category.',
      goal:
        'Built for anyone managing income and expenses across currencies—especially Bangladeshi Taka (BDT) and US Dollars (USD)—who wants an honest monthly picture, quick CSV import/export, and fast filtering without complex accounting rules.',
      myRole:
        'I am designing and developing the cashflow overview charts, multi-currency BDT/USD converter, searchable transaction ledger with inline category editing, CSV importer, and Plaid sandbox integration.',
      toolsDetail:
        'Built with React 19, TypeScript, Vite, and Tailwind CSS on the front end, using Recharts and Lucide icons for interactive monthly bar and category donut visualizations, paired with an Express server supporting live FX conversion, CSV parsing/export, and a Plaid sandbox feed.',
      process:
        'Built in three core views: the Cashflow Overview dashboard (summary metrics, monthly bar chart, and category donut chart), the filterable Transactions ledger with inline recategorization and CSV export, and the Add / Import flow supporting manual entries, CSV uploads, and Plaid sandbox sync.',
      result:
        'Core cashflow visualizations, BDT/USD live conversion, CSV import/export, and Plaid sandbox testing are up and running while final polish is completed before opening a public preview link.',
      screenshots: [
        {
          caption: 'Cashflow overview: BDT/USD live FX toggle, savings rate, monthly bar chart, and category donut',
          variant: 'dashboard',
          imageSrc: '/assets/aistudio/image_58463ad1.png',
          alt: 'Personal Finance Dashboard cashflow overview showing total income, spending, net savings, 84.8% savings rate, monthly bar chart, and category breakdown',
        },
        {
          caption: 'Transactions ledger: search, type and category pill filters, inline category editing, and CSV export',
          variant: 'transactions',
          imageSrc: '/assets/aistudio/image_4bb3bea5.png',
          alt: 'Personal Finance Transactions table with search bar, category filter pills, BDT and USD original amounts, and edit/delete actions',
        },
        {
          caption: 'Add or import cashflow: manual expense/income form, CSV upload, and Plaid Sandbox USD feed',
          variant: 'import',
          imageSrc: '/assets/aistudio/image_476ccad8.png',
          alt: 'Add or import cashflow screen with manual entry form, CSV file importer, and Plaid Sandbox demo feed',
        },
      ],
    },
  },
  {
    slug: 'coffee-shop-website',
    title: 'Coffee Shop Website',
    status: 'Practice project',
    tier: 'earlier',
    summary:
      'A responsive front-end site for an independent roastery with a seasonal menu and reservation inquiry form.',
    tools: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://github.com/Tuli5222/Coffee_website',
    featured: false,
    year: '2024',
    mockupVariant: 'coffee-shop',
  },
  {
    slug: 'ecommerce-website',
    title: 'E-commerce Storefront',
    status: 'Practice project',
    tier: 'earlier',
    summary:
      'A multi-section retail layout exploring product grids, category filtering, and a clean shopping bag drawer.',
    tools: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://github.com/Tuli5222/E-commerceWebsite',
    featured: false,
    year: '2024',
    mockupVariant: 'ecommerce',
  },
  {
    slug: 'technova-landing-page',
    title: 'TechNova Landing Page',
    status: 'Practice project',
    tier: 'earlier',
    summary:
      'A structured product landing page focusing on typographic hierarchy, pricing comparisons, and responsive grids.',
    tools: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://github.com/Tuli5222/TechNova-Landing-page',
    featured: false,
    year: '2024',
    mockupVariant: 'technova',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'ramadan-planner',
    title: 'Free Ramadan Daily Planner',
    subtitle:
      'A digital planner for staying spiritually focused and organized during Ramadan, with worship, prayer tracking, and daily tasks.',
    price: 'Free',
    status: 'available',
    buttonLabel: 'Get it free on Gumroad',
    link: 'https://junainahstudio.gumroad.com/l/ramadan-daily-planner',
    coverVariant: 'ramadan',
    coverImage: '/assets/aistudio/Ramadan_Daily_Planner_9fad6430.png',
    coverAlt:
      'Ramadan Daily Planner printable page with Prayer Tracker, Dua of the Day, Quran Recitation, To Do List, and Notes',
    designNote: 'Warm cream and sage planner page designed for quiet daily worship and reflection.',
  },
  {
    id: 'adhd-survival-guide',
    title: 'The Late-Diagnosis ADHD Survival Guide',
    subtitle:
      'A 30-page toolkit for adults dealing with executive dysfunction, task paralysis, burnout, and home overwhelm.',
    price: 'From $19',
    status: 'available',
    buttonLabel: 'Get it on Gumroad',
    link: 'https://junainahstudio.gumroad.com/l/adhd-survival-guide',
    previewButtonLabel: 'Free preview',
    previewLink: 'https://junainahstudio.gumroad.com/l/adhd-emergency-reset',
    coverVariant: 'adhd',
    coverImage: '/assets/aistudio/The_Late-Diagnosis_ADHD_Survival_Guide_0b31f87a.png',
    coverAlt:
      'The Late-Diagnosis ADHD Survival Guide cover banner showing tablet layout, burnout reset checklists, and home systems',
    designNote: 'Structured 30-page editorial ebook and printable low-friction reset toolkit.',
  },
  {
    id: 'mastering-claude',
    title: 'Mastering Claude: A Practical 4-Tier Framework',
    subtitle:
      'A practical guide to getting clearer, more reliable results with Claude across four progressive skill levels.',
    price: 'From $0 (Pay what you want)',
    status: 'available',
    buttonLabel: 'Get it on Gumroad',
    link: 'https://junainahstudio.gumroad.com/l/mastaring-claude',
    coverVariant: 'claude',
    coverImage: '/assets/aistudio/Mastering_claude_2fb3bec3.webp',
    coverAlt:
      'Mastering Claude: A Practical 4-Tier Framework for Better Results cover design by Mosrika Momin Tuli',
    designNote: 'Clean typographic cover and four-tier progression diagram on deep slate and gold.',
  },
  {
    id: 'kdp-book',
    title: 'Upcoming Paperback & Kindle Edition',
    subtitle:
      'A quiet workbook and reflection companion currently being prepared for print and Kindle release.',
    price: 'Paperback / Kindle',
    status: 'coming-soon',
    buttonLabel: 'Coming soon',
    coverVariant: 'kdp',
  },
];

export interface DesignShowcaseItem {
  id: string;
  category: string;
  title: string;
  description: string;
  imageSrc: string;
  alt: string;
  link?: string;
}

export interface PhotoPlate {
  id: string;
  plateNumber: string;
  title: string;
  category:
    | 'Landscape'
    | 'Water & Flow'
    | 'Botanicals'
    | 'Twilight & Light'
    | 'Still Life'
    | 'Field Life';
  caption: string;
  imageSrc: string;
  alt: string;
  aspect: 'portrait' | 'landscape' | 'tall';
}

export const DESIGN_COVERS: DesignShowcaseItem[] = [
  {
    id: 'mastering-claude-cover',
    category: 'Ebook Cover',
    title: 'Mastering Claude: A Practical 4-Tier Framework',
    description: 'High-contrast serif title typography paired with a stepped four-tier node diagram.',
    imageSrc: '/assets/aistudio/Mastering_claude_2fb3bec3.webp',
    alt: 'Mastering Claude ebook cover by Mosrika Momin Tuli',
    link: 'https://junainahstudio.gumroad.com/l/mastaring-claude',
  },
  {
    id: 'adhd-survival-guide-cover',
    category: 'Toolkit & Cover',
    title: 'The Late-Diagnosis ADHD Survival Guide',
    description: 'Editorial tablet presentation and clean white cover layout for a 30-page adult ADHD guide.',
    imageSrc: '/assets/aistudio/The_Late-Diagnosis_ADHD_Survival_Guide_0b31f87a.png',
    alt: 'The Late-Diagnosis ADHD Survival Guide cover banner and tablet mockup',
    link: 'https://junainahstudio.gumroad.com/l/adhd-survival-guide',
  },
  {
    id: 'adhd-emergency-reset-cover',
    category: 'Printable Checklist',
    title: 'ADHD Emergency Reset (Free Preview)',
    description: 'Calm 1-page printable reset checklist and dopamine menu designed for low-energy days.',
    imageSrc: '/assets/aistudio/ADHD_Emergency_Reset___Survival_Guide_Preview_b4b0f4bc.png',
    alt: 'ADHD Emergency Reset 1-page checklist preview banner',
    link: 'https://junainahstudio.gumroad.com/l/adhd-emergency-reset',
  },
  {
    id: 'ramadan-daily-planner-cover',
    category: 'Planner Layout',
    title: 'Ramadan Daily Planner',
    description: 'Gentle botanical accents, prayer tracker, Dua box, and Quran recitation layout.',
    imageSrc: '/assets/aistudio/Ramadan_Daily_Planner_9fad6430.png',
    alt: 'Ramadan Daily Planner template with prayer tracker and daily reflection sections',
    link: 'https://junainahstudio.gumroad.com/l/ramadan-daily-planner',
  },
];

export interface MicrostockPlatform {
  id: string;
  index: string;
  name: string;
  focus: string;
  description: string;
  handle: string;
  url: string;
}

export const MICROSTOCK_PLATFORMS: MicrostockPlatform[] = [
  {
    id: 'adobe-stock',
    index: '01',
    name: 'Adobe Stock',
    focus: 'Photography · Vectors · Design Assets',
    description:
      'Royalty-free photographs, clean vector graphics, and editorial backgrounds curated for Creative Cloud workflows.',
    handle: 'MosrikaMomin',
    url: 'https://stock.adobe.com/contributor/212785412/MosrikaMomin',
  },
  {
    id: 'shutterstock',
    index: '02',
    name: 'Shutterstock',
    focus: 'Commercial Stock · Illustrations',
    description:
      'Commercial photography and scalable visual assets licensed for digital campaigns, publications, and web projects.',
    handle: 'MosrikaMomin',
    url: 'https://www.shutterstock.com/g/MosrikaMomin',
  },
  {
    id: 'vecteezy',
    index: '03',
    name: 'Vecteezy',
    focus: 'Vectors · Templates · Graphics',
    description:
      'Editable vector illustrations, decorative elements, and graphic templates ready for print and digital design.',
    handle: 'Contributor Profile',
    url: 'https://www.vecteezy.com/members/114886370963563060990',
  },
  {
    id: 'dreamstime',
    index: '04',
    name: 'Dreamstime',
    focus: 'Royalty-Free Media · Stock Photos',
    description:
      'Authentic natural-light scenes, minimalist flat lays, and creative media licensed for editorial and commercial use.',
    handle: 'tuli5222',
    url: 'https://www.dreamstime.com/tuli5222_info',
  },
];

export const POEMS: PoemItem[] = [
  {
    slug: 'the-person-you-sing-for',
    title: 'The Person You Sing For',
    date: '2026-11-18',
    openingLine: 'There is a name you carry softly underneath your breath,',
    excerptLines: [
      'There is a name you carry softly underneath your breath,',
      'not meant for crowded rooms or hurried small-talk tests,',
      'a quiet note you hum before the evening settles in,',
      'the person that you sing for understands where you have been.',
    ],
    body: `There is a name you carry softly underneath your breath,
not meant for crowded rooms or hurried small-talk tests,
a quiet note you hum before the evening settles in,
the person that you sing for understands where you have been.

They hear the verses hidden in the spaces where you pause,
the sentences left open without needing any cause,
the way a single melody can hold a whole week's weight
and leave it on the doorstep like a letter by the gate.

You do not have to polish every syllable or rhyme,
or hurry through the chorus just to stay ahead of time;
when every other listener forgets the bridge you planned,
the person that you sing for always quietly understands.`,
  },
  {
    slug: 'the-unscripted-parts',
    title: 'The Unscripted Parts',
    date: '2026-10-24',
    openingLine: 'I wish you were mine in the ordinary hours,',
    excerptLines: [
      'I wish you were mine in the ordinary hours,',
      'between the morning kettle and the half-written page,',
      'when nobody is watching how we fold the quiet days.',
    ],
    body: `I wish you were mine in the ordinary hours,
between the morning kettle and the half-written page,
when nobody is watching how we fold the quiet days
and put the hurried world away inside a wooden cage.

It is never in the speeches that we carefully rehearse,
not the polished introductions or the neatly balanced verse,
it is the pause before a smile when the rain begins to start—
the gentleness that lingers in the unscripted parts.`,
  },
  {
    slug: 'the-quiet-spaces',
    title: 'The Quiet Spaces',
    date: '2026-09-12',
    openingLine: 'I like you in ways that do not ask for an announcement,',
    excerptLines: [
      'I like you in ways that do not ask for an announcement,',
      'like sunlight finding corners of a room you left at noon.',
    ],
    body: `I like you in ways that do not ask for an announcement,
like sunlight finding corners of a room you left at noon,
an unhurried kind of kindness
that never leaves too soon.

It travels without luggage,
quiet, steady, light, and free—
a soft place in the afternoon
wherever you happen to be.`,
  },
  {
    slug: 'in-the-pauses',
    title: 'In the Pauses',
    date: '2026-08-29',
    openingLine: 'I like you in the pauses when the room forgets to speak,',
    excerptLines: [
      'I like you in the pauses when the room forgets to speak,',
      'when half a thought is plenty for the company we keep.',
    ],
    body: `I like you in the pauses when the room forgets to speak,
when half a thought is plenty for the company we keep,
when tea cools on the windowsill and shadows start to bend
and neither of us hurries toward an answer or an end.

I like you in the margins of an ordinary crowd,
the small unspoken steadiness that never grows too loud,
a quiet kind of anchor through a noisy, shifting week—
the certainty I carry when I can't say it out loud.`,
  },
  {
    slug: 'the-habit-of-holding-back',
    title: 'The Habit of Holding Back',
    date: '2026-08-03',
    openingLine: 'It lives in how I check the room for you before I sit,',
    excerptLines: [
      'It lives in how I check the room for you before I sit,',
      'a small arithmetic of glances nobody else notices.',
    ],
    body: `It lives in how I check the room for you before I sit,
a small arithmetic of glances nobody else notices,
keeping one chair open in the back row of my mind
while pretending that the timing is a simple coincidence.

It is the habit I've developed of folding words in half,
leaving only lighter pieces in the middle of a laugh,
waiting for an easier day to set the heavy down—
and learning how to carry quiet music through a town.`,
  },
  {
    slug: 'that-itch-in-your-heels',
    title: 'That Itch in Your Heels',
    date: '2026-12-10',
    openingLine:
      'That itch in your heels, the one that makes your current surroundings feel three sizes too small.',
    excerptLines: [
      'That itch in your heels, the one that makes your current surroundings feel three sizes too small.',
      'The real question is: what are you running toward, or what are you trying to put three thousand miles between?',
    ],
    body: `That itch in your heels, the one that makes your current surroundings feel three sizes too small.
It’s completely valid. When life gets loud, heavy, or just aggressively routine, the urge to throw a dart at a map and vanish into a place where nobody knows your name is almost magnetic. It’s the brain's purest instinct for air.
The real question is: what are you running toward, or what are you trying to put three thousand miles between?

Are we talking about the good kind of running away—the dusty roads, foreign coffee, getting pleasantly ruined by the world kind? Or is the noise in your head just getting a little too loud where you're sitting right now?`,
  },
  {
    slug: 'the-quiet-privilege-of-not-knowing',
    title: 'The Quiet Privilege of Not Knowing',
    date: '2026-12-06',
    openingLine: 'I miss the quiet privilege of not knowing,',
    excerptLines: [
      'I miss the quiet privilege of not knowing,',
      'back when ignorance still felt like peace.',
    ],
    body: `I miss the quiet privilege of not knowing,
back when ignorance still felt like peace.
When the world was only as big as the neighborhood block,
and the afternoon sun stayed warm on our skin,
before we learned to look past the surface of things
and see the subtle weight trapped within.
We didn't know about the quiet mechanics of loss,
or how fast a good thing can slip through your hand.
We thought grown-ups had all of the answers,
and that life was a simple, well-ordered land.

Now every news headline, every unsaid truth,
every crack in the pavement carries a cost.
You trade away the easy, effortless comfort
for every single piece of wisdom you've crossed.
You can't un-learn the way the machinery moves,
or un-see the shadows behind the bright light.
You just carry the extra weight on your shoulders
and try to sleep through the middle of the night.
It’s a strange kind of mourning, missing the haze,
longing for a time when the waters ran shallow.
Before we were handed the keys to the truth,
and left to wander around in the fallow.`,
  },
  {
    slug: 'a-true-lover-of-the-little-things',
    title: 'A True Lover of the Little Things',
    date: '2026-12-02',
    openingLine: 'Her passport is a novel, and she’s already working on the sequel.',
    excerptLines: [
      'Her passport is a novel, and she’s already working on the sequel.',
      "She doesn't just pass through a landscape;",
      'she sinks deep into the soil and breathes it all in.',
    ],
    body: `Her passport is a novel, and she’s already working on the sequel.
She doesn't just pass through a landscape;
she sinks deep into the soil and breathes it all in.
Her camera isn't a distraction, it's her key,
capturing the texture of a market, the color of a foreign sea,
documenting how nature paints its edges
and how cultures weave their sacred pledges.
You might find her dusty and sun-streaked,
climbing a mountain or running a rugged trail,
exhilarated by the pure, direct language
of physical force, an animal that cannot fail.
Or she might be absolutely still in the dirt,
tending her garden with a patient, soft hand,
creating life from the small, overlooked seed
and listening to the subtle pulse of the land.
She can command a kitchen, a master of spice,
turning a meal into a vibrant, shared art.
But she is just as content on a Friday night,
playing the solo game, protecting her quiet heart.
She doesn't find solace in silence accidental;
she craves the heavy grace of the solitude she seeks,
the freedom that lives in the open expanse
between the grand, ambitious, high-peaked weeks.
People look at her and only see the wide horizon,
the exotic backdrop and the far-off foreign glance.
They miss the way she stops to check the moss,
or the specific way a light shaft starts to dance.
She loves the whole, big, messy, spinning globe,
but it's the tiny, unnoticed piece that brings her to her knees.
She is a tourist of the spectacular, yes—
but she is, first, a true lover of the little things.`,
  },
];

export const NOTES: NoteItem[] = [
  {
    slug: 'how-i-built-the-ai-travel-planner',
    title: 'How I Built the AI Travel Planner',
    date: '2026-11-05',
    subtitle:
      'Building an AI-powered travel companion that brings itinerary planning, interactive maps, and personalized trip management together.',
    summary:
      'Building an AI-powered travel companion that brings structured Gemini itinerary planning, interactive OpenStreetMap routing, natural-language refinement, and backend hardening together.',
    body: [
      'Planning a trip sounds exciting until you actually start doing it. Between researching destinations, comparing prices, organizing daily activities, and figuring out how to get from one place to another, the process can quickly become overwhelming.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'Planning a trip sounds exciting until you actually start doing it. Between researching destinations, comparing prices, organizing daily activities, and figuring out how to get from one place to another, the process can quickly become overwhelming.',
      },
      { type: 'p', text: 'I wanted to make that experience simpler.' },
      {
        type: 'p',
        text: "That's where the idea for AI Travel Planner came from. I set out to build a web application that could turn a few basic travel preferences into a structured, personalized itinerary. But I didn't want it to stop at generating a list of places. I wanted users to be able to explore their plans on a map, adjust them through natural language, manage their budget, and save everything for later.",
      },
      {
        type: 'p',
        text: 'The result is a full-stack AI-powered travel planning application designed to make the entire process more intuitive and flexible.',
      },
      { type: 'h3', text: 'Project Links' },
      {
        type: 'links',
        items: [
          { label: 'Live Demo', url: 'https://ai-travel-planner-eight-chi.vercel.app/' },
          { label: 'GitHub Repository', url: 'https://github.com/Tuli5222/ai-travel-planner' },
        ],
      },
      { type: 'h2', text: 'The Idea and Approach' },
      {
        type: 'p',
        text: 'The main idea was simple: users should be able to enter a destination, set their budget, choose how many days they want to travel, and receive a practical day-by-day itinerary.',
      },
      {
        type: 'p',
        text: "I wanted the generated plans to feel more thoughtful than a generic list of popular attractions. A useful itinerary should consider the traveler's budget, preferred pace, interests, and the geographical relationship between different locations.",
      },
      { type: 'p', text: 'To achieve this, I focused on three important areas:' },
      {
        type: 'ul',
        items: [
          {
            label: 'Personalization',
            text: 'Generating itineraries based on individual travel preferences and budgets.',
          },
          {
            label: 'Flexibility',
            text: 'Allowing users to modify their plans without starting over.',
          },
          {
            label: 'Practicality',
            text: 'Combining itinerary information with interactive maps, travel estimates, and local tips.',
          },
        ],
      },
      { type: 'h2', text: 'How I Built It' },
      { type: 'h3', text: '1. Creating the Frontend Experience' },
      {
        type: 'p',
        text: 'I built the frontend using React 19, TypeScript, Vite, and Tailwind CSS v4.',
      },
      {
        type: 'p',
        text: 'React helped me organize the application into reusable components and manage the different parts of the planning experience. I used TypeScript to maintain more predictable data structures and improve consistency across the application.',
      },
      {
        type: 'p',
        text: 'Vite provided the development and build environment, while Tailwind CSS made it easier to create a responsive interface without relying on a large collection of custom stylesheets.',
      },
      {
        type: 'p',
        text: 'From the beginning, I considered both desktop and mobile users. On desktop, the application uses a split-screen workspace where users can view their itinerary alongside the interactive map. On mobile, the interface adapts to a more focused layout with fixed bottom navigation for Plan, Map, and Saved sections.',
      },
      {
        type: 'p',
        text: 'I also paid attention to smaller usability details, including touch-friendly controls, mobile input sizing, and a full-height map experience.',
      },
      { type: 'h3', text: '2. Integrating Google Gemini for AI Trip Planning' },
      { type: 'p', text: 'The AI functionality is the core of the application.' },
      {
        type: 'p',
        text: "I integrated Google's Gemini API using the @google/genai SDK. Rather than exposing AI requests directly from the frontend, I created a backend API using Node.js and Express to handle itinerary generation and refinement.",
      },
      {
        type: 'p',
        text: 'The application accepts destination, budget, trip duration, travel pace, and optional preferences. These inputs are sent to the backend, where they are used to construct the AI request.',
      },
      {
        type: 'p',
        text: 'One important implementation decision was using structured JSON responses with a defined response schema. This helps ensure that generated itineraries follow a consistent format that the frontend can process and display.',
      },
      { type: 'p', text: 'The generated itinerary includes:' },
      {
        type: 'ul',
        items: [
          { text: 'Daily plans with numbered stops.' },
          { text: 'Suggested arrival times and activity categories.' },
          { text: 'Short descriptions for each destination.' },
          { text: 'Estimated costs for individual stops.' },
          { text: 'Estimated walking or local transit times between consecutive stops.' },
          { text: "Explanations of why each location fits the traveler's preferences." },
          { text: 'Local travel tips and daily budget estimates.' },
        ],
      },
      {
        type: 'p',
        text: 'I also implemented a primary Gemini model with an automatic fallback model, alongside retry handling for temporary availability and rate-limit issues. This helps make the AI integration more resilient when a model is temporarily unavailable.',
      },
      { type: 'h3', text: '3. Making Travel Plans Visual with Interactive Maps' },
      {
        type: 'p',
        text: "I didn't want users to rely entirely on reading itinerary cards. Understanding where places are located and how they connect is an important part of planning a trip.",
      },
      { type: 'p', text: 'For this, I integrated Leaflet and React-Leaflet with OpenStreetMap.' },
      {
        type: 'p',
        text: 'The map displays numbered, color-coded markers that correspond to the days and stop order in the itinerary. Dashed route lines connect the locations planned for each day, making it easier to understand the overall travel flow.',
      },
      {
        type: 'p',
        text: 'Users can filter the map by individual days, select a stop to focus on its location, open map popups, and access the corresponding OpenStreetMap location.',
      },
      {
        type: 'p',
        text: 'I also added an address and place search feature using the free Nominatim geocoding API.',
      },
      {
        type: 'p',
        text: "Users can search for landmarks, neighborhoods, and addresses, with the search biased toward their selected travel destination. To respect Nominatim's usage policy, I implemented a throttled request queue that limits requests to one per second. I also added session-based coordinate caching to avoid repeatedly resolving previously searched locations.",
      },
      {
        type: 'p',
        text: 'One of my goals here was to create a useful mapping experience without depending on paid mapping API keys.',
      },
      { type: 'h3', text: '4. Building an Interactive AI Refinement System' },
      { type: 'p', text: 'A generated itinerary is a starting point, not necessarily the final plan.' },
      {
        type: 'p',
        text: 'Travelers often change their minds. They might want to slow down a particular day, reduce dining expenses, add more cultural experiences, or spend more time at a favorite location.',
      },
      {
        type: 'p',
        text: 'To make this possible, I developed a natural-language refinement feature.',
      },
      {
        type: 'p',
        text: 'Users can simply describe what they want to change in one message. The application sends the existing itinerary and refinement instructions to the backend, where Gemini generates the proposed updates.',
      },
      {
        type: 'p',
        text: 'I also wanted users to remain in control of their plans. Instead of immediately replacing the existing itinerary, the application presents a staged preview of the proposed changes.',
      },
      {
        type: 'p',
        text: 'Users can review the changes, see the updated map, and choose to apply or discard them.',
      },
      { type: 'p', text: 'I added a few more features to make editing practical:' },
      {
        type: 'ul',
        items: [
          { label: 'Stop Locking', text: 'Protect favorite locations from being changed during AI refinements.' },
          { label: 'Manual Reordering', text: 'Move stops earlier or later within a day using simple controls.' },
          { label: 'Undo', text: 'Reverse the most recent applied edit or reordering.' },
          { label: 'Quick Suggestions', text: 'Use predefined refinement prompts for common adjustments.' },
        ],
      },
      {
        type: 'p',
        text: 'Keeping the itinerary and map synchronized while supporting these editing operations was an important part of the development process.',
      },
      { type: 'h3', text: '5. Adding Today Companion Mode and Local Trip Saving' },
      {
        type: 'p',
        text: 'I wanted the application to remain useful after the planning process was complete.',
      },
      {
        type: 'p',
        text: "That's why I added Today Companion Mode, which lets users switch from the complete itinerary to a focused single-day view. They can navigate between previous and upcoming days without having to scroll through the entire trip.",
      },
      {
        type: 'p',
        text: "I also implemented a saved trips feature using the browser's localStorage.",
      },
      {
        type: 'p',
        text: 'Users can save their itineraries without creating an account, reopen previously saved trips, view trip summaries, and delete trips they no longer need.',
      },
      {
        type: 'p',
        text: 'For geocoding, I used sessionStorage to cache resolved coordinates during the browser session. This helps previously searched locations load faster when revisiting a trip.',
      },
      {
        type: 'p',
        text: 'These features keep the application lightweight and remove the need for a separate user account system for local trip management.',
      },
      { type: 'h3', text: '6. Security and Backend Hardening' },
      {
        type: 'p',
        text: 'Beyond the main features, I also paid attention to how the backend handles incoming requests and application data.',
      },
      {
        type: 'p',
        text: 'Since the application communicates with an external AI service, I wanted to avoid treating security as an afterthought.',
      },
      { type: 'p', text: 'I implemented several server-side protections:' },
      {
        type: 'ul',
        items: [
          { label: 'Origin and CORS Guard', text: 'Adds server-side checks to control which origins can access the API.' },
          { label: 'Per-IP Rate Limiting', text: 'Helps reduce excessive API requests.' },
          { label: 'HTTP Security Headers', text: 'Adds additional protection through appropriate response headers.' },
          { label: 'Content Security Policy (CSP)', text: 'Helps control which resources the application is allowed to load.' },
          { label: 'Input and Output Sanitization', text: 'Helps prevent unsafe data from being processed or displayed.' },
        ],
      },
      {
        type: 'p',
        text: 'I also kept the Gemini API key on the server side rather than exposing it in frontend code.',
      },
      {
        type: 'p',
        text: 'These measures helped me approach the project as a full-stack application rather than just a frontend interface connected to an AI model.',
      },
      { type: 'h2', text: 'Technology Stack' },
      {
        type: 'p',
        text: 'I used a TypeScript-based stack across the frontend and backend to keep the application consistent and maintainable.',
      },
      { type: 'h3', text: 'Frontend' },
      {
        type: 'ul',
        items: [
          { text: 'React 19' },
          { text: 'TypeScript' },
          { text: 'Vite' },
          { text: 'Tailwind CSS v4' },
        ],
      },
      { type: 'h3', text: 'Backend' },
      {
        type: 'ul',
        items: [
          { text: 'Node.js' },
          { text: 'Express' },
          { text: 'TypeScript' },
          { text: 'tsx for development' },
        ],
      },
      { type: 'h3', text: 'AI Integration' },
      {
        type: 'ul',
        items: [
          { text: 'Google Gemini API' },
          { text: '@google/genai SDK' },
          { text: 'Structured JSON response schemas' },
          { text: 'Primary and fallback model handling' },
        ],
      },
      { type: 'h3', text: 'Mapping and Geocoding' },
      {
        type: 'ul',
        items: [
          { text: 'Leaflet' },
          { text: 'React-Leaflet' },
          { text: 'OpenStreetMap' },
          { text: 'Nominatim API' },
        ],
      },
      { type: 'h3', text: 'Browser Storage' },
      {
        type: 'ul',
        items: [
          { text: 'localStorage for saved trips' },
          { text: 'sessionStorage for geocoding cache' },
        ],
      },
      { type: 'h3', text: 'Security' },
      {
        type: 'ul',
        items: [
          { text: 'Server-side origin and CORS protection' },
          { text: 'Per-IP rate limiting' },
          { text: 'HTTP security headers' },
          { text: 'Content Security Policy' },
          { text: 'Input and output sanitization' },
        ],
      },
      { type: 'h3', text: 'Icons and Typography' },
      {
        type: 'ul',
        items: [
          { text: 'Lucide React' },
          { text: 'Plus Jakarta Sans' },
          { text: 'DM Sans' },
          { text: 'JetBrains Mono' },
        ],
      },
      { type: 'h2', text: 'Challenges and What I Learned' },
      {
        type: 'p',
        text: 'Building this application was an opportunity to work with several technologies together and understand how they interact in a real-world project.',
      },
      {
        type: 'p',
        text: 'One of the more interesting challenges was handling AI-generated data. Generating an itinerary is one thing, but making sure that data fits a predictable structure and works correctly with the rest of the application requires careful planning. Structured JSON responses helped me create a more consistent connection between the backend and frontend.',
      },
      {
        type: 'p',
        text: 'Another challenge was keeping the itinerary and interactive map synchronized. When users refine their plans, lock stops, or manually reorder locations, those changes need to be reflected throughout the interface.',
      },
      {
        type: 'p',
        text: 'Working with OpenStreetMap and Nominatim also gave me a better understanding of geocoding, request throttling, caching, and the importance of respecting third-party service policies.',
      },
      {
        type: 'p',
        text: 'I also learned to think beyond the visible interface by considering API protection, input validation, security headers, and backend error handling.',
      },
      {
        type: 'p',
        text: 'Overall, this project strengthened my understanding of full-stack development and showed me how AI can become part of a practical application rather than simply generating text.',
      },
      { type: 'h2', text: 'Final Thoughts' },
      {
        type: 'p',
        text: 'AI Travel Planner started with a simple goal: make organizing a trip easier.',
      },
      {
        type: 'p',
        text: 'Along the way, it became a project that brought together AI integration, frontend development, backend architecture, interactive mapping, browser storage, and security considerations.',
      },
      {
        type: 'p',
        text: 'What I enjoyed most was building the experience around the AI-generated itinerary. The ability to refine a plan, protect favorite stops, visualize daily routes, and revisit saved trips makes the application much more useful than a basic itinerary generator.',
      },
      {
        type: 'p',
        text: "For me, this project reinforced an important idea: building with AI isn't just about generating an answer. It's about creating a complete experience that makes that answer useful.",
      },
      {
        type: 'p',
        text: 'AI Travel Planner is my attempt to put that idea into practice.',
        emphasis: true,
      },
    ],
  },
  {
    slug: 'what-i-learned-designing-an-ebook',
    title: 'What I Learned Designing Digital Products',
    date: '2026-09-19',
    subtitle:
      'From a simple idea to a finished digital product — exploring the creative process behind ebooks, planners, templates, and more.',
    summary:
      'Exploring the creative process behind ebooks, planners, and templates—balancing visual hierarchy, functionality, consistency, and usability.',
    body: [
      "I've always enjoyed creating things that combine creativity with practicality. Over time, that interest led me into designing digital products, including ebooks, planners, templates, journals, and other downloadable resources.",
    ],
    blocks: [
      {
        type: 'p',
        text: "I've always enjoyed creating things that combine creativity with practicality. Over time, that interest led me into designing digital products, including ebooks, planners, templates, journals, and other downloadable resources.",
      },
      {
        type: 'p',
        text: 'What initially seemed like a straightforward design process turned out to involve much more than choosing colors, arranging text, and making things look attractive.',
      },
      {
        type: 'p',
        text: 'A good digital product needs to be visually appealing, but it also needs to be useful, easy to understand, and thoughtfully organized.',
      },
      {
        type: 'p',
        text: "Through this process, I've learned to approach digital product design not just as a visual exercise, but as a way of creating something that genuinely adds value to someone's everyday life.",
      },
      { type: 'h2', text: 'Starting With an Idea, Not a Design' },
      {
        type: 'p',
        text: 'One of the first things I learned was that good design starts before opening a design tool.',
      },
      {
        type: 'p',
        text: "Every product begins with an idea, but an idea alone isn't enough. I need to understand what the product is supposed to accomplish, who might use it, and what problem it is trying to solve.",
      },
      {
        type: 'p',
        text: 'For example, designing a planner requires a different approach from designing an ebook. A planner needs functional layouts, writing space, and an intuitive structure. An ebook needs a clear reading flow, comfortable typography, and a well-organized presentation of information.',
      },
      {
        type: 'p',
        text: 'Understanding the purpose of a product helps me make better design decisions from the beginning.',
      },
      { type: 'h2', text: 'Learning the Balance Between Aesthetics and Functionality' },
      {
        type: 'p',
        text: "I enjoy experimenting with colors, typography, layouts, and visual styles. But one important lesson I've learned is that attractive design doesn't automatically make a product useful.",
      },
      {
        type: 'p',
        text: "A planner can look beautiful but become frustrating if there's not enough writing space. An ebook can have an interesting cover but feel difficult to read if the typography and spacing aren't carefully considered.",
      },
      {
        type: 'p',
        text: 'I gradually started paying more attention to the relationship between visual design and usability.',
      },
      { type: 'p', text: 'I now think about things like:' },
      {
        type: 'ul',
        items: [
          { text: 'Clear visual hierarchy and information organization.' },
          { text: 'Readable typography and comfortable line spacing.' },
          { text: 'Consistent colors, margins, and layout systems.' },
          { text: 'Enough white space to avoid overwhelming the reader.' },
          { text: 'Practical layouts that work for their intended purpose.' },
        ],
      },
      {
        type: 'p',
        text: 'The goal is to make a product that looks good and feels effortless to use.',
      },
      { type: 'h2', text: 'Developing a Consistent Visual Identity' },
      {
        type: 'p',
        text: 'Another important part of the process has been learning how to create a consistent visual language.',
      },
      {
        type: 'p',
        text: 'I experiment with different color palettes, typography combinations, graphic elements, and layout styles depending on the product and its intended audience.',
      },
      {
        type: 'p',
        text: 'Some projects call for a minimal and elegant appearance, while others benefit from something more expressive, colorful, or playful.',
      },
      {
        type: 'p',
        text: 'Rather than following the same design style for everything, I try to give each product its own identity while maintaining a sense of visual consistency throughout.',
      },
      {
        type: 'p',
        text: 'This has helped me become more intentional about design choices instead of simply following trends.',
      },
      { type: 'h2', text: 'Designing for the People Who Will Use It' },
      {
        type: 'p',
        text: 'Creating something for personal enjoyment is different from creating something for other people to use.',
      },
      {
        type: 'p',
        text: "When designing digital products, I try to put myself in the user's position.",
      },
      {
        type: 'p',
        text: "Is the information easy to find? Does the layout make sense? Can someone understand how to use the template without additional instructions? Does the product work well on the devices or platforms it's intended for?",
      },
      {
        type: 'p',
        text: 'These questions influence everything from page structure to the smallest visual details.',
      },
      {
        type: 'p',
        text: "I've learned that good design isn't about showing how much you can add. Sometimes, removing unnecessary elements makes a product significantly better.",
      },
      { type: 'h2', text: 'Understanding the Details of Digital Product Creation' },
      {
        type: 'p',
        text: 'Designing a digital product also means thinking beyond the design itself.',
      },
      {
        type: 'p',
        text: 'An ebook needs a logical chapter structure, consistent page formatting, and a suitable export format. A printable planner needs appropriate page dimensions, margins, and print-friendly layouts. A digital template needs to be organized and easy to customize.',
      },
      {
        type: 'p',
        text: "I've become more aware of the practical details involved in preparing products for distribution.",
      },
      { type: 'p', text: 'This includes:' },
      {
        type: 'ul',
        items: [
          { text: 'Organizing content before designing.' },
          { text: 'Maintaining consistent layouts across multiple pages.' },
          { text: 'Choosing appropriate fonts and visual assets.' },
          { text: 'Checking alignment, spacing, and readability.' },
          { text: 'Preparing clean, high-quality PDF exports.' },
          { text: 'Reviewing the final product before publishing.' },
        ],
      },
      {
        type: 'p',
        text: 'These details might not always be immediately visible, but they make a significant difference to the finished product.',
      },
      { type: 'h2', text: 'Learning to Think Like a Digital Product Creator' },
      {
        type: 'p',
        text: 'One of the biggest changes in my approach has been moving from thinking only about individual designs to thinking about complete products.',
      },
      {
        type: 'p',
        text: "A digital product isn't just a collection of beautifully designed pages. It needs a clear purpose, a logical structure, a consistent experience, and a presentation that communicates its value.",
      },
      {
        type: 'p',
        text: "I've also learned to consider how a product will be presented to potential customers. Covers, previews, product descriptions, and mockups all contribute to how people understand what they're buying.",
      },
      {
        type: 'p',
        text: 'This has introduced me to a broader creative process that connects design, content, branding, and product presentation.',
      },
      { type: 'h2', text: 'Tools and Creative Workflow' },
      {
        type: 'p',
        text: 'My digital product workflow combines design tools, creative experimentation, and AI-assisted ideation.',
      },
      {
        type: 'p',
        text: 'Depending on the project, I work with tools such as Canva for page layouts and product design, along with AI tools to explore concepts, generate ideas, and speed up parts of the creative process.',
      },
      {
        type: 'p',
        text: 'I use these tools as part of the process rather than letting them make every creative decision.',
      },
      {
        type: 'p',
        text: 'The final direction still depends on thoughtful choices about content, layout, typography, visual consistency, and usability.',
      },
      { type: 'h2', text: 'What This Experience Has Taught Me' },
      {
        type: 'p',
        text: 'Looking back, designing digital products has taught me several things:',
      },
      {
        type: 'ul',
        items: [
          {
            label: 'Simplicity is intentional.',
            text: 'A clean design often takes more thought than a complicated one.',
          },
          {
            label: 'Function comes first.',
            text: 'Every design element should have a reason to exist.',
          },
          {
            label: 'Consistency builds trust.',
            text: 'Small details matter when creating a complete product.',
          },
          {
            label: 'The audience matters.',
            text: 'Good products are designed around the people who will use them.',
          },
          {
            label: 'Iteration is part of the process.',
            text: 'The first version is rarely the best version.',
          },
          {
            label: 'Presentation matters.',
            text: 'A well-designed product also needs to be communicated and presented clearly.',
          },
        ],
      },
      {
        type: 'p',
        text: "Most importantly, I've learned to see digital product design as a combination of creativity and problem-solving.",
      },
      { type: 'h2', text: 'Final Thoughts' },
      {
        type: 'p',
        text: 'I enjoy the entire process of turning an idea into something tangible — organizing information, experimenting with visual styles, refining layouts, and eventually preparing a finished product that someone else can use.',
      },
      {
        type: 'p',
        text: "Whether it's an ebook, a planner, a journal, or a template, I want my work to feel thoughtful, practical, and visually engaging.",
      },
      {
        type: 'p',
        text: "I'm still experimenting, learning new techniques, and finding better ways to approach the creative process.",
      },
      {
        type: 'p',
        text: "For me, that's one of the most rewarding parts of creating digital products: there's always another idea to explore and another opportunity to make something better.",
      },
    ],
  },
  {
    slug: 'why-four-doors-instead-of-a-resume',
    title: 'Why Four Doors Instead of a Resume',
    date: '2026-12-01',
    summary:
      'Structuring Junainah Studio around four chapters—Development, Design & Photography, Writing, and Shop—instead of a single traditional resume.',
    body: [
      'A resume usually begins with a familiar question: What do you do?',
    ],
    blocks: [
      {
        type: 'p',
        text: 'A resume usually begins with a familiar question: What do you do?',
      },
      {
        type: 'p',
        text: 'It expects a title, a list of skills, a few experiences, and perhaps a collection of achievements arranged in chronological order. There is nothing wrong with that format. It is useful, practical, and often necessary.',
      },
      {
        type: 'p',
        text: "But when I started building Junainah Studio, I felt that a traditional resume couldn't quite show the full picture.",
      },
      {
        type: 'p',
        text: 'My work doesn\'t fit neatly under one title. I build websites and web applications, explore visual design, take photographs, write poetry, and create digital products. These interests may seem different at first, but they are all connected by the same curiosity: the desire to make something meaningful.',
      },
      {
        type: 'p',
        text: "I didn't want visitors to see a long list of things I can do. I wanted them to experience the different sides of what I create.",
      },
      { type: 'p', text: 'So I chose four doors.' },
      { type: 'h2', text: 'Four ways into my work' },
      {
        type: 'p',
        text: 'Each door represents a different part of my creative practice.',
      },
      { type: 'h3', text: '01 — Development' },
      {
        type: 'p',
        text: 'This is where ideas become functional experiences. It includes websites, front-end projects, web applications, and AI-powered tools. I enjoy the process of turning a problem into something people can actually use — from planning the interface to writing the code that brings it to life.',
      },
      { type: 'h3', text: '02 — Design & Photography' },
      {
        type: 'p',
        text: 'This door is about visual communication. It brings together ebook covers, brand identity, templates, and photography. I enjoy working with typography, composition, color, and small details that give a visual idea its character.',
      },
      { type: 'h3', text: '03 — Writing' },
      {
        type: 'p',
        text: 'Not everything I create needs to be functional or commercial. Some things are simply meant to be expressed. This space is for my poems and notes — a quieter side of the studio where I can explore thoughts, language, and observations without needing to turn everything into a product.',
      },
      { type: 'h3', text: '04 — Shop' },
      {
        type: 'p',
        text: 'This is where ideas become things people can take with them. It includes digital products such as ebooks, planners, and books. I see this as another form of creativity: understanding a need, organizing information, and designing something useful and enjoyable to use.',
      },
      { type: 'h2', text: 'Why doors?' },
      {
        type: 'p',
        text: 'A door is an invitation. You can choose which one to open, where to begin, and how far you want to explore.',
      },
      {
        type: 'p',
        text: 'That idea felt more natural to me than placing every project under a single professional heading. It gives each discipline its own space while allowing them to belong to the same studio.',
      },
      {
        type: 'p',
        text: 'The four doors also reflect something I believe about creative work: people are rarely just one thing. Skills overlap. Interests evolve. A developer can be a photographer; a designer can be a writer; a person who enjoys making things can also enjoy building a business around them.',
      },
      {
        type: 'p',
        text: "I didn't want to hide those connections just to make my work look more conventional.",
      },
      { type: 'h2', text: 'A portfolio should feel like an introduction' },
      {
        type: 'p',
        text: 'Junainah Studio is not intended to be a replacement for every traditional professional document. There are moments when a resume is exactly what is needed.',
      },
      { type: 'p', text: 'This is something different.' },
      {
        type: 'p',
        text: 'I wanted to build a place where someone could understand not only what I have made, but also how I think, what I enjoy exploring, and the kinds of things I want to make next.',
      },
      {
        type: 'p',
        text: 'The design follows that same idea. The four doors sit together as chapters of one studio, with their own identities but a shared visual language. Visitors can explore a specific discipline or step back and see the wider collection of work.',
      },
      { type: 'h2', text: 'More than four categories' },
      {
        type: 'p',
        text: 'The four doors are not meant to define the limits of what I can do. They are simply a starting point.',
      },
      {
        type: 'p',
        text: "My interests will change, new projects will happen, and some ideas will lead somewhere I haven't imagined yet. The studio should have room to grow with them.",
      },
      {
        type: 'p',
        text: 'I could have made another resume-style portfolio. Instead, I built an experience that feels closer to how I see myself: curious, multidisciplinary, and always learning.',
      },
      {
        type: 'p',
        text: 'Four doors. Four chapters. One evolving studio.',
        emphasis: true,
      },
      {
        type: 'p',
        text: 'Welcome to Junainah Studio.',
      },
    ],
  },
];

export const MILESTONES: MilestoneItem[] = [
  {
    year: '2026',
    title: 'AI Travel Planner goes live',
    detail: 'The first flagship project, a live AI itinerary planner with interactive maps.',
  },
  {
    year: '2026',
    title: 'Digital products launch on Gumroad',
    detail: 'Mastering Claude, the Late-Diagnosis ADHD Survival Guide, and the free Ramadan planner.',
  },
  {
    year: '2025',
    title: 'Junainah Studio founded',
    detail: 'Founded by Mosrika Momin Tuli to bring code, design, photography, and writing under one roof.',
  },
  {
    year: '2017–2021',
    title: 'Computer Science and Engineering degree',
    detail: 'The technical foundation behind every web application and tool.',
  },
];

export const ABOUT_PARAGRAPHS = [
  "I'm Mosrika Momin Tuli, a Computer Science and Engineering graduate and the founder of Junainah Studio. I build websites and apps, design brands and ebooks, take photographs, and write poetry. Different as they look, they come from the same habit: noticing small details and turning them into something people can use or feel.",
  'I studied Computer Science and Engineering from 2017 to 2021, and I started Junainah Studio in 2025 to bring my work together in one place. Since then I have launched digital journals and planners on Gumroad and built projects such as an AI travel planner.',
  "Whether you need a fast, thoughtful website, a calm brand and ebook layout, or a quiet digital tool, I'd love to build something lasting with you.",
];

export const TOOLS_I_USE = [
  'React',
  'TypeScript',
  'Express',
  'Tailwind CSS',
  'Vite',
  'GSAP',
  'Recharts',
  'Leaflet',
  'Gemini API',
  'Figma',
  'Canva',
];

export const PHOTOGRAPHY_PLATES: PhotoPlate[] = [
  {
    id: 'plate-01-morning-mist',
    plateNumber: '01',
    title: 'Morning Mist Over the Ridges',
    category: 'Landscape',
    caption:
      'Ribbons of early morning cloud drifting between layered green hill ridges beneath a clear pale sky.',
    imageSrc: '/assets/photography/IMG_7091_cafb3106.jpg',
    alt: 'Layers of green mountain ridges veiled in soft morning mist beneath a pale blue sky',
    aspect: 'portrait',
  },
  {
    id: 'plate-02-lone-tree',
    plateNumber: '02',
    title: 'The Lone Ridge Tree',
    category: 'Landscape',
    caption:
      'A solitary weathered tree silhouetted in sharp relief against cerulean sky and distant hill haze.',
    imageSrc: '/assets/photography/IMG_7097_b169b93f.jpg',
    alt: 'Bare sculpted tree standing on a grassy hilltop overlooking misty ridges and cerulean sky',
    aspect: 'portrait',
  },
  {
    id: 'plate-03-silk-waterfall',
    plateNumber: '03',
    title: 'Silk Over Limestone',
    category: 'Water & Flow',
    caption:
      'A slow-shutter study turning stepped river cascades into smooth white silk beneath dense forest vines.',
    imageSrc: '/assets/photography/IMG_6755_da5afe1d.jpg',
    alt: 'Long-exposure photograph of a silky stepped waterfall surrounded by dense green jungle foliage',
    aspect: 'portrait',
  },
  {
    id: 'plate-04-whitewater-rapids',
    plateNumber: '04',
    title: 'Whitewater Current',
    category: 'Water & Flow',
    caption:
      'Fast-shutter counterpart capturing every spray and crest as the river tumbles over dark stone ledges.',
    imageSrc: '/assets/photography/IMG_6758_97519785.jpg',
    alt: 'Crisp high-shutter capture of foaming whitewater rapids pouring over dark rocky river steps',
    aspect: 'portrait',
  },
  {
    id: 'plate-05-turquoise-river-boatmen',
    plateNumber: '05',
    title: 'Turquoise River Boatmen',
    category: 'Field Life',
    caption:
      'Two river boatmen steadying a narrow wooden hull with bamboo poles across vivid mineral-blue water.',
    imageSrc: '/assets/photography/IMG_3484_a50b6108.jpg',
    alt: 'Two men in a wooden boat using bamboo poles along sunlit turquoise river water',
    aspect: 'landscape',
  },
  {
    id: 'plate-06-twin-water-lilies',
    plateNumber: '06',
    title: 'Twin Pink Water Lilies',
    category: 'Botanicals',
    caption:
      'Two blooming pink water lilies casting crisp shadowed silhouettes across calm pond water.',
    imageSrc: '/assets/photography/IMG_1346_0caf2432.jpg',
    alt: 'Two bright pink water lilies rising out of still dark water alongside broad lily pads',
    aspect: 'portrait',
  },
  {
    id: 'plate-07-sun-dried-chilies',
    plateNumber: '07',
    title: 'Sun-Dried Red Chilies',
    category: 'Still Life',
    caption:
      'An overhead harvest study of freshly spread crimson and orange chilies catching afternoon sunlight.',
    imageSrc: '/assets/photography/IMG_7116_5a66c01b.jpg',
    alt: 'Dense overhead pattern of bright red and orange chilies drying in warm sunlight',
    aspect: 'portrait',
  },
  {
    id: 'plate-08-reed-low-sun',
    plateNumber: '08',
    title: 'Reed Against the Low Sun',
    category: 'Twilight & Light',
    caption:
      'A slender wild grass plume catching the rim of amber light just as the sun touches the hill ridge.',
    imageSrc: '/assets/photography/IMG_6942_b05ac0c2.jpg',
    alt: 'Delicate wild grass panicle silhouetted directly against a glowing orange sunset',
    aspect: 'portrait',
  },
  {
    id: 'plate-09-towers-at-dusk',
    plateNumber: '09',
    title: 'Towers at Dusk',
    category: 'Twilight & Light',
    caption:
      'Twin transmission pylons reflected over golden river ripples, framed from the bow of a wooden boat.',
    imageSrc: '/assets/photography/IMG_4750_7c5284e4.jpg',
    alt: 'Two steel transmission towers standing in sunlit river water viewed past a dark wooden boat bow at sunset',
    aspect: 'tall',
  },
  {
    id: 'plate-10-tide-silver-sky',
    plateNumber: '10',
    title: 'Tide Under Silver Sky',
    category: 'Water & Flow',
    caption:
      'Liquid pewter and warm gold specular light across rolling evening surf near the shore.',
    imageSrc: '/assets/photography/IMG_2581_9a2ea7f9.jpg',
    alt: 'Rolling ocean waves gleaming with silver-gold afternoon reflections under a muted grey sky',
    aspect: 'portrait',
  },
  {
    id: 'plate-11-stems-amber-dusk',
    plateNumber: '11',
    title: 'Stems in Amber Dusk',
    category: 'Twilight & Light',
    caption:
      'Soft-focus twilight horizon behind quiet dark leaf silhouettes swaying at the edge of evening.',
    imageSrc: '/assets/photography/IMG_5365_53b0cade.jpg',
    alt: 'Slender botanical stems and leaves silhouetted cleanly against an apricot evening sky',
    aspect: 'portrait',
  },
  {
    id: 'plate-12-rooftop-perch',
    plateNumber: '12',
    title: 'Rooftop Perch',
    category: 'Twilight & Light',
    caption:
      'Evening pigeons settled quietly along a wire rooftop perch against layered ochre clouds.',
    imageSrc: '/assets/photography/IMG_4714_80d146b3.jpg',
    alt: 'Silhouette of pigeons resting on a tall rooftop frame against a warm amber sunset sky',
    aspect: 'portrait',
  },
  {
    id: 'plate-13-coral-evening-silhouette',
    plateNumber: '13',
    title: 'Coral Evening Silhouette',
    category: 'Twilight & Light',
    caption:
      'Gnarled branches reaching into a deep coral-and-apricot sunset over quiet neighborhood rooftops.',
    imageSrc: '/assets/photography/IMG_4694_deb2e3ae.jpg',
    alt: 'Twisted bare tree branches silhouetted against a glowing coral and gold sunset',
    aspect: 'portrait',
  },
  {
    id: 'plate-14-new-fern-frond',
    plateNumber: '14',
    title: 'New Fern Frond',
    category: 'Botanicals',
    caption:
      'Fresh emerald leaves unfurling close to ochre earth and dry forest grass after rain.',
    imageSrc: '/assets/photography/IMG_1752_48510bc9.jpg',
    alt: 'Bright green young fern frond emerging against warm reddish soil and dry grass',
    aspect: 'portrait',
  },
  {
    id: 'plate-15-hibiscus-path',
    plateNumber: '15',
    title: 'Hibiscus by the Path',
    category: 'Botanicals',
    caption:
      'A deep red hibiscus bloom bending gently above a sandy rural lane under soft overcast light.',
    imageSrc: '/assets/photography/IMG_4757_7cab416e.jpg',
    alt: 'Crimson hibiscus flower in sharp focus along a tree-lined dirt path under soft daylight',
    aspect: 'tall',
  },
  {
    id: 'plate-16-coastal-palm-signpost',
    plateNumber: '16',
    title: 'Coastal Palm Signpost',
    category: 'Landscape',
    caption:
      'Hand-lettered wooden boards weathered by salt air along a sandy shoreline palm.',
    imageSrc: '/assets/photography/IMG_4725_ddd22e4b.jpg',
    alt: 'Four weathered wooden beach signs reading SAND, RELAX, SURF, and BEACH nailed to a coastal palm trunk',
    aspect: 'portrait',
  },
  {
    id: 'plate-17-afternoon-matcha-sunflower',
    plateNumber: '17',
    title: 'Afternoon Matcha & Sunflower',
    category: 'Still Life',
    caption:
      'A quiet faceless study of woven pink-and-ivory fabric, warm brick light, iced matcha, and a single sunflower.',
    imageSrc: '/assets/photography/IMG_6446_eef00861.jpg',
    alt: 'Faceless still life with a textured pink-and-ivory handbag, a bright sunflower stem, and an iced matcha drink in warm afternoon light',
    aspect: 'portrait',
  },
];

