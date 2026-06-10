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
    tagline: 'Interfaces that convert, not just impress.',
    blurb:
      'Editorial layouts, considered typography, and motion with intent. Every screen earns attention and routes it toward the action that matters to your business.',
    outcomes: [
      'Higher conversion at every funnel step — typically 12–28% on primary CTAs',
      'A first impression that closes deals before sales even speaks',
      'Lower bounce on first visit and longer engaged sessions'
    ],
    deliverables: [
      'Discovery, audience map and wireframes',
      'Hi-fidelity Figma design system',
      'Interaction & motion specifications',
      'Clickable prototype walkthroughs'
    ],
    pairs: ['web-development', 'brand-identity'],
    imageHue: '#5B5BFF'
  },
  {
    number: '02',
    slug: 'web-development',
    title: 'Website Development',
    tagline: 'Engineered for speed, search, and scale.',
    blurb:
      'Production-grade Next.js, Astro, or headless builds — fast, accessible, indexable, and easy for your in-house team to own and extend.',
    outcomes: [
      'Sub-1-second loads on real devices and networks',
      'Top-quartile Core Web Vitals — direct lift on organic ranking',
      'Marketing iteration without engineering bottlenecks'
    ],
    deliverables: [
      'Hand-built Next.js / Astro front-end',
      'Headless CMS integration (Sanity, Storyblok, Contentful)',
      'Analytics, attribution and event tracking',
      'CI/CD deploys and a written handover'
    ],
    pairs: ['web-design', 'seo-conversion'],
    imageHue: '#E8FF52'
  },
  {
    number: '03',
    slug: 'bespoke-platforms',
    title: 'Bespoke Platforms & Internal Tools',
    tagline: 'Software that fits your business — not the other way round.',
    blurb:
      'Custom client portals, operations dashboards, internal apps, and bespoke SaaS — for when off-the-shelf tools stop fitting and spreadsheets start sprawling.',
    outcomes: [
      'Operators save 10–40 hours per week against manual workflows',
      'Live decisions backed by real data, not stale CSV exports',
      'A system your team actually wants to use'
    ],
    deliverables: [
      'Solution architecture and data model',
      'Custom front-end and API build',
      'Role-based auth, audit logs, observability',
      'Documentation and team training'
    ],
    pairs: ['web-development', 'data-pipelines'],
    imageHue: '#0B0D10'
  },
  {
    number: '04',
    slug: 'ai-integration',
    title: 'AI Integration & Implementation',
    tagline: 'AI woven into the work — not bolted on the side.',
    blurb:
      'Embed Claude, GPT, and open-weight models into the products and processes you already run, with the evals, guardrails, and observability to keep them dependable in production.',
    outcomes: [
      'Ship new product capabilities customers will pay for',
      'Faster team velocity without expanding headcount',
      'Measurable lift on the metric your board cares about'
    ],
    deliverables: [
      'Use-case scoping and ROI model',
      'Model selection, prompts and tool design',
      'Evaluation suite and observability',
      'Production rollout and enablement'
    ],
    pairs: ['ai-chatbot', 'ai-automation'],
    imageHue: '#5B5BFF'
  },
  {
    number: '05',
    slug: 'ai-chatbot',
    title: 'AI Chatbot Assistants',
    tagline: 'A teammate on every page, around the clock.',
    blurb:
      'Customer-facing assistants and internal copilots grounded in your knowledge base, product, and policies — with confident handoffs to humans the moment certainty drops.',
    outcomes: [
      'Resolve 40–70% of tier-1 inquiries automatically',
      '24/7 support coverage without overnight staffing',
      'Sales motion that qualifies and books while you sleep'
    ],
    deliverables: [
      'Knowledge ingestion and retrieval (RAG)',
      'Conversation design and brand voice tuning',
      'Handoff, escalation and CRM logging',
      'Evals, guardrails and weekly tuning'
    ],
    pairs: ['ai-voice-agent', 'ai-integration'],
    imageHue: '#E8FF52'
  },
  {
    number: '06',
    slug: 'ai-voice-agent',
    title: 'AI Voice Calling Agents',
    tagline: 'Pick up every call. Qualify every lead.',
    blurb:
      'Conversational voice agents that answer inbound calls, qualify leads, book appointments, recover no-shows, and route hot opportunities to your team in real time.',
    outcomes: [
      'Zero missed calls — including evenings, weekends, and peak demand',
      'Instant lead qualification, no human latency',
      'Measurable lift in show-up and booking conversion rates'
    ],
    deliverables: [
      'Voice agent design and dialogue model',
      'Telephony integration (Twilio, Vapi, Telnyx)',
      'Calendar, CRM and ticketing handoff',
      'Call review dashboard and tuning loop'
    ],
    pairs: ['ai-chatbot', 'crm-integration'],
    imageHue: '#FF7849'
  },
  {
    number: '07',
    slug: 'ai-automation',
    title: 'AI Workflow Automation',
    tagline: 'The busywork, gone — quietly.',
    blurb:
      'We map the manual steps hiding inside your operations and replace them with reliable agents, triggers, and integrations across the tools you already use.',
    outcomes: [
      'Reclaim 20–60 hours per week per affected team',
      'Fewer dropped balls between systems and stakeholders',
      'Audit trails your ops lead can stand behind'
    ],
    deliverables: [
      'Process audit and automation roadmap',
      'Workflow build (n8n, Make, Zapier or custom)',
      'LLM orchestration where it pays off',
      'Monitoring, alerting and handover'
    ],
    pairs: ['crm-integration', 'invoice-automation'],
    imageHue: '#5B5BFF'
  },
  {
    number: '08',
    slug: 'crm-integration',
    title: 'CRM Integration & Setup',
    tagline: 'One source of truth for revenue.',
    blurb:
      'HubSpot, Salesforce, Pipedrive, Attio, or Close — configured properly, integrated with your wider stack, and automated against the lifecycle you actually run.',
    outcomes: [
      'Clean pipeline visibility for sales and leadership',
      'No more "where did that lead go?" — every touch logged',
      'Forecasting that doesn’t lie to the board'
    ],
    deliverables: [
      'CRM architecture and data model',
      'Implementation, migration and dedup',
      'Lifecycle automations and lead scoring',
      'Reporting, dashboards and team training'
    ],
    pairs: ['ai-automation', 'data-pipelines'],
    imageHue: '#0B0D10'
  },
  {
    number: '09',
    slug: 'invoice-automation',
    title: 'Invoice & Finance Automation',
    tagline: 'Get paid faster, with fewer fingers on the keyboard.',
    blurb:
      'Automated invoice generation, sending, dunning, reconciliation, and reporting across Stripe, Xero, QuickBooks, NetSuite, and your CRM. Built once, runs forever.',
    outcomes: [
      'Days Sales Outstanding down 20–40% in the first quarter',
      'Finance team unblocked from manual chasing and matching',
      'Real-time cash visibility for the leadership team'
    ],
    deliverables: [
      'Billing flow design end-to-end',
      'Stripe / Xero / QuickBooks integration',
      'Dunning, reminders and recovery flows',
      'Finance dashboard and reporting'
    ],
    pairs: ['crm-integration', 'data-pipelines'],
    imageHue: '#E8FF52'
  },
  {
    number: '10',
    slug: 'data-pipelines',
    title: 'Data Pipelines & Cleaning',
    tagline: 'Decisions are only as good as the data underneath them.',
    blurb:
      'ETL pipelines, warehouse builds, deduplication, and ongoing data quality work — so your dashboards, AI features, and forecasts stop disagreeing with each other.',
    outcomes: [
      'A single, trusted source of truth across systems',
      'Dashboards leadership will actually act on',
      'AI features grounded in clean, fresh, complete data'
    ],
    deliverables: [
      'Source-system audit and schema design',
      'Pipelines (Fivetran, Airbyte or custom)',
      'Warehouse build (BigQuery, Snowflake, Postgres)',
      'Data quality monitoring and ownership'
    ],
    pairs: ['bespoke-platforms', 'crm-integration'],
    imageHue: '#FF7849'
  },
  {
    number: '11',
    slug: 'brand-identity',
    title: 'Brand Identity',
    tagline: 'A point of view, made visible.',
    blurb:
      'Positioning, narrative, marks, type systems, and verbal identity that hold up across every surface — and that your sales and marketing teams can actually use.',
    outcomes: [
      'Distinct in a crowded category — easier to be remembered, easier to recommend',
      'Consistent across web, deck, product and ads',
      'Brand equity that compounds with every campaign'
    ],
    deliverables: [
      'Positioning, narrative and messaging house',
      'Logo, wordmark and visual system',
      'Type, colour and motion principles',
      'Brand guidelines document'
    ],
    pairs: ['web-design', 'seo-conversion'],
    imageHue: '#0B0D10'
  },
  {
    number: '12',
    slug: 'seo-conversion',
    title: 'SEO & Conversion Optimisation',
    tagline: 'Found, then converted.',
    blurb:
      'Technical SEO, Core Web Vitals, structured data, and a CRO experiment programme that turns sustained organic growth into pipeline you can forecast.',
    outcomes: [
      'Sustained, compounding organic traffic month after month',
      '8–25% lift on primary conversion within a quarter',
      'A testing culture rooted in real user behaviour, not opinions'
    ],
    deliverables: [
      'Technical SEO audit and roadmap',
      'On-page, schema and content briefs',
      'A/B testing programme and tooling',
      'Monthly performance readouts'
    ],
    pairs: ['web-design', 'brand-identity'],
    imageHue: '#5B5BFF'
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
      'We rebuilt the brand around a single idea: deliberate motion. New mark, editorial typography, and a site that opens like a hand-bound report. We layered in an AI chatbot that briefs partners before client calls.',
    outcome:
      'Inbound qualified leads tripled in the first quarter, with a measurable lift in time-on-page and a marked drop in “same brochure as everyone else” feedback from prospects.',
    metrics: [
      { label: 'Qualified inbound', value: '+214%' },
      { label: 'Page weight', value: '−63%' },
      { label: 'Partner-prep time', value: '−41%' }
    ],
    services: ['Brand Identity', 'Web Design', 'AI Chatbot Assistants'],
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
      'We mapped the intake flow end-to-end, built a calm, accessible booking surface, and deployed an AI voice agent for inbound calls — paired with an AI chatbot on the site. Both hand off to reception with full transcript and context the moment certainty drops.',
    outcome:
      'Three clinics piloted in week one. By month three, the agents were handling six in ten first-touches and the reception team was finally able to focus on the cases that needed them.',
    metrics: [
      { label: 'Tier-1 deflection', value: '62%' },
      { label: 'Booking completion', value: '+38%' },
      { label: 'Patient CSAT', value: '4.8 / 5' }
    ],
    services: ['AI Voice Calling Agents', 'AI Chatbot Assistants', 'Website Development'],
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
      'We rebuilt the front-end on a headless stack, consolidated their CRMs into HubSpot with clean lifecycle automations, and stood up a daily data pipeline so finance and marketing finally read the same numbers.',
    outcome:
      'Higher AOV, lower CAC, and a returning-customer ratio their CFO actually believes.',
    metrics: [
      { label: 'AOV', value: '+27%' },
      { label: 'Returning revenue', value: '+44%' },
      { label: 'CAC', value: '−19%' }
    ],
    services: ['Website Development', 'CRM Integration & Setup', 'Data Pipelines & Cleaning'],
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
      'We rebuilt the ops surface from scratch as a bespoke internal platform pulling from their TMS, accounting system, and driver app, with an AI workflow that triages every morning and surfaces the dispatch decisions that need a human first.',
    outcome:
      'Their dispatchers stopped chasing tabs. The CFO stopped chasing dispatchers.',
    metrics: [
      { label: 'Manual reporting time', value: '−78%' },
      { label: 'On-time delivery', value: '+11%' },
      { label: 'Hours saved / week', value: '142' }
    ],
    services: ['Bespoke Platforms & Internal Tools', 'AI Workflow Automation', 'Data Pipelines & Cleaning'],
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
      'A modular site system per property, sharing one quiet design language. A booking flow that loads in under a second and remembers what you almost booked last time, with an SEO programme that finally beats the OTAs on their own keywords.',
    outcome:
      'Direct bookings now outpace OTA channels for the first time. The brand finally feels like the rooms.',
    metrics: [
      { label: 'Direct bookings', value: '+58%' },
      { label: 'Mobile conversion', value: '+34%' },
      { label: 'OTA dependency', value: '−22%' }
    ],
    services: ['Web Design', 'Website Development', 'SEO & Conversion Optimisation'],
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
      'A faster headless storefront, an invoice and refund automation layer for their growing wholesale arm, and a pre-order playbook that turns drops into events.',
    outcome:
      'Their last drop sold through in nine hours with the highest margin quarter on record.',
    metrics: [
      { label: 'Drop sell-through', value: '100%' },
      { label: 'ROAS', value: '4.6x' },
      { label: 'DSO (wholesale)', value: '−42%' }
    ],
    services: ['Brand Identity', 'Website Development', 'Invoice & Finance Automation'],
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
      'A new AI voice agent for inbound calls and an AI chatbot for the site, both grounded in their matter types and routed through the partner team. The website became a real funnel, not a brochure.',
    outcome:
      'Same partners, twice the qualified pipeline.',
    metrics: [
      { label: 'Qualified consults', value: '+102%' },
      { label: 'Avg response time', value: '< 4 min' },
      { label: 'No-show rate', value: '−48%' }
    ],
    services: ['AI Voice Calling Agents', 'AI Chatbot Assistants', 'Web Design'],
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
      'A positioning sprint, then a new identity and site that put the wedge front and centre. We also embedded an AI integration inside the product that finally turned onboarding into a guided, value-first experience.',
    outcome:
      'Sign-ups climbed, time-to-value dropped, and inbound mentions doubled in the first 90 days.',
    metrics: [
      { label: 'Trial sign-ups', value: '+88%' },
      { label: 'Activation rate', value: '+31%' },
      { label: 'Brand search', value: '2x' }
    ],
    services: ['Brand Identity', 'Web Design', 'AI Integration & Implementation'],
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
    a: 'Most engagements land between £8k and £80k depending on scope. Brand or website refreshes start around £8k; full rebuilds, AI integrations, and bespoke platforms typically sit between £25k and £80k. We send a fixed quote after a 30-minute scoping call — no estimate-and-add-on games.'
  },
  {
    q: 'How long does a build take?',
    a: 'A focused site rebuild ships in 6–10 weeks. AI integrations, voice agents, and automation work usually run in parallel sprints of 2–4 weeks per workflow. Bespoke platforms are 8–16 weeks depending on data complexity. We never start a project we can’t finish on the date we promised.'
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
    a: 'Front-end: Next.js, Astro, and Webflow. Back-end and platforms: Node, Postgres, Supabase, Vercel. AI: Claude, GPT, open-weights, n8n, Make, Vapi for voice, Twilio. CRM: HubSpot, Salesforce, Pipedrive, Attio. Data: Fivetran, Airbyte, BigQuery, Snowflake. We pick the boring choice when it works and the new one only when it pays off.'
  },
  {
    q: 'How do AI voice agents actually work? Will my customers know?',
    a: 'Yes — disclosure is built in by default. Modern voice agents are noticeably good but never deceptive. They handle structured tasks (qualification, booking, FAQs, no-show recovery) and hand off to a human the moment a call gets nuanced. You get every transcript and a quality dashboard.'
  },
  {
    q: 'Is our data safe with you?',
    a: 'We hold ISO 27001-aligned processes, sign mutual NDAs by default, and run all client data through EU-hosted infrastructure unless you specifically require otherwise. AI prompts and outputs are logged in your own environment, not ours.'
  },
  {
    q: 'Do you keep working with us after launch?',
    a: 'Optionally. We offer monthly retainers for ongoing growth, AI tuning, automation expansion, and CRO — but never as a condition of the build. You own the code, the integrations, and the relationship.'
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
