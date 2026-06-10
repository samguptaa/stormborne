export type Service = {
  number: string;
  slug: string;
  title: string;
  tagline: string;
  blurb: string;
  outcomes: string[];
  deliverables: string[];
  pairs: string[];
  imageHue: string;
};

export const services: Service[] = [
  {
    number: '01',
    slug: 'web-design',
    title: 'Web Design',
    tagline: 'Interfaces that earn attention.',
    blurb:
      'Editorial layouts, considered typography, and motion that feels intentional. Every pixel justifies its rent.',
    outcomes: [
      'Brand-defining first impressions',
      'Clear hierarchy that converts visitors',
      'Design systems your team can extend'
    ],
    deliverables: [
      'Discovery & wireframes',
      'Hi-fidelity Figma system',
      'Interaction & motion specs',
      'Prototype walkthroughs'
    ],
    pairs: ['web-development', 'brand-identity'],
    imageHue: '#5B5BFF'
  },
  {
    number: '02',
    slug: 'web-development',
    title: 'Web Development',
    tagline: 'Built once. Built right.',
    blurb:
      'Hand-coded Next.js, Astro, or Webflow builds — fast, accessible, search-friendly, and easy for your team to own.',
    outcomes: [
      'Sub-1s loads on real networks',
      '95+ Lighthouse across the board',
      'CMS your marketing team will actually use'
    ],
    deliverables: [
      'Next.js / Astro build',
      'Headless CMS integration',
      'Analytics & event tracking',
      'CI deploys & handover docs'
    ],
    pairs: ['web-design', 'seo-performance'],
    imageHue: '#E8FF52'
  },
  {
    number: '03',
    slug: 'ai-automation',
    title: 'AI Automation',
    tagline: 'The work, without the work.',
    blurb:
      'We map the busywork hiding inside your operations and replace it with reliable agents, workflows, and integrations.',
    outcomes: [
      'Reclaim 20–60 hours per week per team',
      'Fewer dropped balls between tools',
      'Audit trails your ops lead can defend'
    ],
    deliverables: [
      'Process audit & automation map',
      'Agent / workflow build (n8n, Make, custom)',
      'LLM orchestration & evals',
      'Observability & handover'
    ],
    pairs: ['ai-agents', 'web-development'],
    imageHue: '#FF7849'
  },
  {
    number: '04',
    slug: 'brand-identity',
    title: 'Brand Identity',
    tagline: 'A point of view, made visible.',
    blurb:
      'Logos, marks, type systems, and verbal identity that holds up across every surface you ship.',
    outcomes: [
      'Distinct in a crowded category',
      'Consistent across web, deck, and product',
      'A brand book your team will reference'
    ],
    deliverables: [
      'Positioning & narrative',
      'Logo & wordmark system',
      'Type, colour, motion principles',
      'Brand guidelines doc'
    ],
    pairs: ['web-design', 'content-strategy'],
    imageHue: '#0B0D10'
  },
  {
    number: '05',
    slug: 'ecommerce',
    title: 'E-commerce',
    tagline: 'Shopfronts that sell while you sleep.',
    blurb:
      'Shopify, Shopify Hydrogen, and custom commerce — from PDP polish to full re-platforming.',
    outcomes: [
      'Higher conversion at every funnel step',
      'AOV lift via merchandising & UX',
      'A stack your ops team can scale'
    ],
    deliverables: [
      'Storefront UX & build',
      'Subscriptions, bundles, upsells',
      'CRO experiment roadmap',
      'Email & retention flows'
    ],
    pairs: ['conversion-optimization', 'paid-media'],
    imageHue: '#5B5BFF'
  },
  {
    number: '06',
    slug: 'seo-performance',
    title: 'SEO & Performance',
    tagline: 'Found, fast, and forever indexed.',
    blurb:
      'Technical SEO, content architecture, and Core Web Vitals work that compounds month after month.',
    outcomes: [
      'Sustained organic growth',
      'Top-quartile Core Web Vitals',
      'Schema and structured data done right'
    ],
    deliverables: [
      'Technical audit & roadmap',
      'On-page & schema implementation',
      'Topical content briefs',
      'Monthly reporting cadence'
    ],
    pairs: ['content-strategy', 'web-development'],
    imageHue: '#E8FF52'
  },
  {
    number: '07',
    slug: 'paid-media',
    title: 'Paid Media',
    tagline: 'Spend that proves itself.',
    blurb:
      'Meta, Google, LinkedIn, and TikTok — with creative we make, copy we test, and dashboards you trust.',
    outcomes: [
      'Lower CAC quarter over quarter',
      'Creative cadence that beats fatigue',
      'Full-funnel attribution clarity'
    ],
    deliverables: [
      'Channel strategy & budget split',
      'Creative production & iteration',
      'Conversion API & tracking setup',
      'Weekly experiment reports'
    ],
    pairs: ['conversion-optimization', 'ecommerce'],
    imageHue: '#FF7849'
  },
  {
    number: '08',
    slug: 'ai-agents',
    title: 'AI Agents & Copilots',
    tagline: 'A teammate that never sleeps.',
    blurb:
      'Customer-facing assistants, internal copilots, and RAG over your knowledge — shipped with evals, not vibes.',
    outcomes: [
      'Resolve 40–70% of tier-1 tickets',
      'Faster sales motion with grounded answers',
      'Knowledge that updates itself'
    ],
    deliverables: [
      'Use-case scoping & ROI model',
      'Agent build (Claude, GPT, open-weights)',
      'Evals, guardrails, observability',
      'Team enablement & rollout'
    ],
    pairs: ['ai-automation', 'web-development'],
    imageHue: '#0B0D10'
  },
  {
    number: '09',
    slug: 'content-strategy',
    title: 'Content & Strategy',
    tagline: 'Story before sprint.',
    blurb:
      'Positioning, narrative, and messaging architecture — so what you ship later actually lands.',
    outcomes: [
      'Sharper market positioning',
      'A messaging house your team rallies around',
      'Editorial calendar with intent, not filler'
    ],
    deliverables: [
      'Positioning workshops',
      'Messaging framework',
      'Site & sales copy',
      'Editorial calendar & briefs'
    ],
    pairs: ['brand-identity', 'seo-performance'],
    imageHue: '#5B5BFF'
  },
  {
    number: '10',
    slug: 'conversion-optimization',
    title: 'Conversion Optimisation',
    tagline: 'Compound interest, but for funnels.',
    blurb:
      'Quant + qual research, experiment design, and shipping the changes that move the metric that matters.',
    outcomes: [
      '8–25% lift on primary conversion',
      'A testing culture, not a vanity backlog',
      'Decisions rooted in real user data'
    ],
    deliverables: [
      'Heuristic & analytics audit',
      'Hypothesis backlog',
      'A/B test programme',
      'Quarterly impact readouts'
    ],
    pairs: ['paid-media', 'web-design'],
    imageHue: '#E8FF52'
  }
];

export type CaseStudy = {
  slug: string;
  client: string;
  sector: string;
  tagline: string;
  year: string;
  cover: string;
  brief: string;
  approach: string;
  outcome: string;
  metrics: { label: string; value: string }[];
  services: string[];
  accent: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'nordvale-capital',
    client: 'Nordvale Capital',
    sector: 'Wealth Management',
    tagline: 'Quiet authority for a private bank rebuild.',
    year: '2026',
    cover: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1600&q=80',
    brief:
      'Nordvale serves multigenerational families across the UK and Switzerland. Their digital surface looked like every other private bank — vague, beige, forgettable.',
    approach:
      'We rebuilt the brand around a single idea: deliberate motion. New mark, editorial typography, and a site that opens like a hand-bound report. We also shipped an AI advisor concierge that briefs partners before client calls.',
    outcome:
      'Inbound qualified leads tripled in the first quarter, with a measurable lift in time-on-page and a marked drop in “same brochure as everyone else” feedback from prospects.',
    metrics: [
      { label: 'Qualified inbound', value: '+214%' },
      { label: 'Page weight', value: '−63%' },
      { label: 'Partner-prep time', value: '−41%' }
    ],
    services: ['Brand Identity', 'Web Design', 'AI Agents'],
    accent: '#1F2A44'
  },
  {
    slug: 'helix-surgical',
    client: 'Helix Surgical',
    sector: 'Healthcare',
    tagline: 'AI triage that doesn’t feel like a chatbot.',
    year: '2026',
    cover: 'https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?w=1600&q=80',
    brief:
      'A network of independent surgical clinics needed to reduce phone-line strain without compromising the personal touch their reputation depends on.',
    approach:
      'We mapped the intake flow end-to-end, built a calm, accessible booking surface, and layered in an LLM triage agent grounded in their clinical playbooks — with a clear handoff to human staff whenever certainty drops.',
    outcome:
      'Three clinics piloted in week one. By month three, the agent was handling six in ten first-touches and the reception team was finally able to focus on the cases that needed them.',
    metrics: [
      { label: 'Tier-1 deflection', value: '62%' },
      { label: 'Booking completion', value: '+38%' },
      { label: 'Patient CSAT', value: '4.8 / 5' }
    ],
    services: ['AI Automation', 'Web Development', 'CRO'],
    accent: '#0F3D3E'
  },
  {
    slug: 'veridian-field',
    client: 'Veridian Field',
    sector: 'Sustainable Goods',
    tagline: 'A storefront that feels like the field it came from.',
    year: '2025',
    cover: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=1600&q=80',
    brief:
      'A DTC essentials brand with cult product and chaotic infrastructure. Three storefronts, two CRMs, no single view of the customer.',
    approach:
      'We rebuilt on Shopify Hydrogen, unified the data layer, and shipped a subscription experience that finally matched their packaging. Then a content engine to keep the journal honest.',
    outcome:
      'Higher AOV, lower CAC, and a returning-customer ratio their CFO actually believes.',
    metrics: [
      { label: 'AOV', value: '+27%' },
      { label: 'Returning revenue', value: '+44%' },
      { label: 'CAC', value: '−19%' }
    ],
    services: ['E-commerce', 'Brand Identity', 'Paid Media'],
    accent: '#4F6B2D'
  },
  {
    slug: 'atlas-logistics',
    client: 'Atlas Logistics',
    sector: 'B2B Operations',
    tagline: 'Forty spreadsheets, one calm dashboard.',
    year: '2025',
    cover: 'https://images.unsplash.com/photo-1494412519320-aa613dfb7738?w=1600&q=80',
    brief:
      'A mid-market freight company running half its business through email and the other half through Excel. Decisions were slow because the data was slow.',
    approach:
      'We rebuilt the ops surface from scratch — a single internal app pulling from their TMS, accounting system, and driver app, with an AI co-pilot that surfaces what to look at first thing each morning.',
    outcome:
      'Their dispatchers stopped chasing tabs. The CFO stopped chasing dispatchers.',
    metrics: [
      { label: 'Manual reporting time', value: '−78%' },
      { label: 'On-time delivery', value: '+11%' },
      { label: 'Hours saved / week', value: '142' }
    ],
    services: ['AI Automation', 'Web Development', 'Brand Identity'],
    accent: '#1B1E26'
  },
  {
    slug: 'lumen-and-loom',
    client: 'Lumen & Loom',
    sector: 'Boutique Hospitality',
    tagline: 'A booking surface that whispers, not shouts.',
    year: '2025',
    cover: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1600&q=80',
    brief:
      'A collection of independent hotels needed a unified digital presence without losing the character that made each property special.',
    approach:
      'A modular site system per property, sharing one quiet design language. A booking flow that loads in under a second and remembers what you almost booked last time.',
    outcome:
      'Direct bookings now outpace OTA channels for the first time. The brand finally feels like the rooms.',
    metrics: [
      { label: 'Direct bookings', value: '+58%' },
      { label: 'Mobile conversion', value: '+34%' },
      { label: 'OTA dependency', value: '−22%' }
    ],
    services: ['Web Design', 'Web Development', 'CRO'],
    accent: '#6B4A2A'
  },
  {
    slug: 'forge-athletic',
    client: 'Forge Athletic',
    sector: 'Performance Apparel',
    tagline: 'Less hype. More heat.',
    year: '2025',
    cover: 'https://images.unsplash.com/photo-1517438476312-10d79c077509?w=1600&q=80',
    brief:
      'A challenger sportswear brand outgrowing its founder-built site. They needed retail-grade execution without the retail-grade overhead.',
    approach:
      'A faster Shopify build, a paid media engine with creative iterated weekly, and a pre-order playbook that turns drops into events.',
    outcome:
      'Their last drop sold through in nine hours with the highest margin quarter on record.',
    metrics: [
      { label: 'Drop sell-through', value: '100%' },
      { label: 'ROAS', value: '4.6x' },
      { label: 'Email revenue', value: '+62%' }
    ],
    services: ['E-commerce', 'Paid Media', 'Web Design'],
    accent: '#7B1E1E'
  },
  {
    slug: 'mercer-legal',
    client: 'Mercer Legal',
    sector: 'Professional Services',
    tagline: 'Client intake, finally fit for the firm.',
    year: '2025',
    cover: 'https://images.unsplash.com/photo-1589994965851-a8f479c573a9?w=1600&q=80',
    brief:
      'A growing firm losing first calls to slower response times. The website looked the part — the process behind it didn’t.',
    approach:
      'A new intake assistant grounded in their matter types, with a confidence-aware handoff to the partner team. The site became a real funnel, not a brochure.',
    outcome:
      'Same partners, twice the qualified pipeline.',
    metrics: [
      { label: 'Qualified consults', value: '+102%' },
      { label: 'Avg response time', value: '< 4 min' },
      { label: 'No-show rate', value: '−48%' }
    ],
    services: ['AI Agents', 'Web Design', 'Content Strategy'],
    accent: '#243B53'
  },
  {
    slug: 'otterly',
    client: 'Otterly',
    sector: 'B2B SaaS',
    tagline: 'A rebrand the market actually noticed.',
    year: '2024',
    cover: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=1600&q=80',
    brief:
      'Five years of feature shipping had left the brand muddled and the site fragmented. They needed a single, honest story.',
    approach:
      'A positioning sprint, then a new identity and site that put the wedge front and centre. We also built the LLM-powered onboarding flow inside the product.',
    outcome:
      'Sign-ups climbed, time-to-value dropped, and inbound mentions doubled in the first 90 days.',
    metrics: [
      { label: 'Trial sign-ups', value: '+88%' },
      { label: 'Activation rate', value: '+31%' },
      { label: 'Brand search', value: '2x' }
    ],
    services: ['Brand Identity', 'Web Design', 'AI Agents'],
    accent: '#3A38C7'
  }
];

export const testimonials = [
  {
    quote:
      'Stormborne moved faster than our internal team and somehow ended up understanding our customer better. The new site outperformed three months of paid testing in its first week.',
    author: 'Amelia Hartwell',
    role: 'CMO, Nordvale Capital'
  },
  {
    quote:
      'They treated the AI work like real engineering, not theatre. Evals, guardrails, a proper handover. We trust the agent because they made us trust the process.',
    author: 'Dr. Idris Reyes',
    role: 'Clinical Director, Helix Surgical'
  },
  {
    quote:
      'I have worked with five agencies in eight years. This is the only one that left us with a system instead of a mess.',
    author: 'Junko Tanaka',
    role: 'Head of Brand, Veridian Field'
  },
  {
    quote:
      'Calm, opinionated, and obsessed with the metric we care about. Stormborne are the team we recommend when friends ask.',
    author: 'Marcus Okafor',
    role: 'Founder, Forge Athletic'
  }
];

export const faqs = [
  {
    q: 'What does a typical project cost?',
    a: 'Most engagements land between £8k and £60k depending on scope. Brand or website refreshes start around £8k; full rebuilds with AI work tend to sit between £25k and £60k. We send a fixed quote after a 30-minute scoping call — no estimate-and-add-on games.'
  },
  {
    q: 'How long does a build take?',
    a: 'A focused site rebuild ships in 6–10 weeks. AI automation work runs in parallel sprints of 2–4 weeks per workflow. We never start a project we can’t finish on the date we promised.'
  },
  {
    q: 'Do you work with our existing team?',
    a: 'Yes — most of our best work happens with in-house teams, not around them. We can lead, embed, or augment depending on where you need the leverage.'
  },
  {
    q: 'Where are you based?',
    a: 'Stormborne is a distributed studio with a creative core in the UK and engineers across Europe. We meet clients in London and Manchester regularly and travel when it counts.'
  },
  {
    q: 'What stacks do you build on?',
    a: 'For sites: Next.js, Astro, and Webflow. For commerce: Shopify and Hydrogen. For AI: Claude, GPT, open-weights, n8n, and custom orchestration. We pick the boring choice when it works and the new one only when it pays off.'
  },
  {
    q: 'Do you keep working with us after launch?',
    a: 'Optionally. We offer monthly retainers for ongoing growth, AI tuning, and CRO work — but never as a condition of the build. You own the code and the relationship.'
  },
  {
    q: 'How do we get started?',
    a: 'Send a short note via the contact form with the problem you’re trying to solve. We reply within one business day with a 30-minute call invite if it looks like a fit.'
  }
];

export const principles = [
  {
    title: 'Calm under pressure',
    body: 'Tight deadlines and loud problems. We move quickly because we plan honestly.'
  },
  {
    title: 'Make it measurable',
    body: 'Every project has a metric we agree on at week one. We point at it at the end.'
  },
  {
    title: 'Ship, then sharpen',
    body: 'Working software beats perfect plans. We build in increments your team can use this week.'
  },
  {
    title: 'Own the boring parts',
    body: 'Observability, docs, handover, evals. The unsexy work is where projects live or die.'
  }
];

export const stats = [
  { value: '120+', label: 'Projects shipped' },
  { value: '£42M', label: 'Revenue moved through our builds' },
  { value: '4.9/5', label: 'Average client rating' },
  { value: '11 yrs', label: 'In the storm together' }
];

export const clients = [
  'Nordvale', 'Helix', 'Veridian', 'Atlas', 'Lumen & Loom', 'Forge', 'Mercer', 'Otterly',
  'Halden', 'Sable & Co', 'Northwind', 'Brightline', 'Marlow', 'Kestrel', 'Ironwood'
];
