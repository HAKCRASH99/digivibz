import {
  Bot,
  Code2,
  Film,
  LayoutTemplate,
  Mail,
  MapPin,
  Palette,
  PenLine,
  Rocket,
  Search,
  SearchCheck,
  Share2,
  ShieldCheck,
  Smartphone,
  Target,
  Users,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

/**
 * Copy + data for the Services page (`/services`).
 *
 * NOTE: every entry carries a `slug` — the future detail pages will live at
 * `/service/<slug>`. Those pages are built in a later pass; for now the
 * cards are presentational and the slugs keep the URLs ready.
 */

export type ServiceCategoryId = 'growth' | 'creative' | 'web' | 'reputation';

export interface ServiceCategory {
  id: ServiceCategoryId;
  label: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  { id: 'growth', label: 'Marketing & Growth' },
  { id: 'creative', label: 'Creative & Content' },
  { id: 'web', label: 'Web & Apps' },
  { id: 'reputation', label: 'Reputation & AI' },
];

export interface Service {
  /** Future service page: `/service/<slug>` */
  slug: string;
  name: string;
  category: ServiceCategoryId;
  description: string;
  /** Three concrete things the engagement ships with. */
  deliverables: string[];
  icon: LucideIcon;
}

/** All fifteen services, in the order the client listed them. */
export const SERVICES: Service[] = [
  {
    slug: 'social-media-marketing',
    name: 'Social Media Marketing',
    category: 'growth',
    description: 'Consistent, on-brand social content and campaigns that turn followers into buyers.',
    deliverables: ['Channel strategy', 'Content calendar', 'Paid social'],
    icon: Share2,
  },
  {
    slug: 'application-development',
    name: 'Application Development',
    category: 'web',
    description: 'Fast, reliable mobile apps built around the way your customers actually use them.',
    deliverables: ['UX flows', 'iOS & Android', 'API integration'],
    icon: Smartphone,
  },
  {
    slug: 'content-writing',
    name: 'Content Writing',
    category: 'creative',
    description: 'Clear, persuasive copy for every page, post, and campaign in your funnel.',
    deliverables: ['Landing pages', 'Blog systems', 'Email copy'],
    icon: PenLine,
  },
  {
    slug: 'online-reputation-management',
    name: 'Online Reputation Management',
    category: 'reputation',
    description: 'Monitor reviews, shape your narrative, and keep customer trust working in your favour.',
    deliverables: ['Review monitoring', 'Response playbook', 'Crisis plan'],
    icon: ShieldCheck,
  },
  {
    slug: 'graphic-designing',
    name: 'Graphic Designing',
    category: 'creative',
    description: 'Identity, collateral, and campaign creative that makes your brand look the part.',
    deliverables: ['Brand identity', 'Campaign creative', 'Design systems'],
    icon: Palette,
  },
  {
    slug: 'google-my-business',
    name: 'Google My Business',
    category: 'growth',
    description: 'Optimised listings that put you on the map — literally — for local searches.',
    deliverables: ['Listing setup', 'Review growth', 'Local posts'],
    icon: MapPin,
  },
  {
    slug: 'web-development',
    name: 'Web Development',
    category: 'web',
    description: 'Custom builds with clean code, fast load times, and conversion paths baked in.',
    deliverables: ['Custom build', 'Core Web Vitals', 'Analytics setup'],
    icon: Code2,
  },
  {
    slug: 'web-designing',
    name: 'Web Designing',
    category: 'web',
    description: 'Interfaces designed to guide attention, reduce friction, and earn the click.',
    deliverables: ['Wireframes', 'UI design', 'Conversion audit'],
    icon: LayoutTemplate,
  },
  {
    slug: 'email-marketing',
    name: 'Email Marketing',
    category: 'growth',
    description: 'Automated sequences that nurture leads and bring customers back on schedule.',
    deliverables: ['Lifecycle flows', 'Newsletters', 'Segmentation'],
    icon: Mail,
  },
  {
    slug: 'video-editing',
    name: 'Video Editing',
    category: 'creative',
    description: 'Scroll-stopping edits for ads, socials, and the story your brand needs to tell.',
    deliverables: ['Short-form edits', 'Ad creative', 'Motion graphics'],
    icon: Film,
  },
  {
    slug: 'influencer-marketing',
    name: 'Influencer Marketing',
    category: 'growth',
    description: 'The right voices, matched to your market, with performance you can track.',
    deliverables: ['Creator matching', 'Campaign ops', 'Performance tracking'],
    icon: Users,
  },
  {
    slug: 'ai-automation',
    name: 'Ai Automation',
    category: 'reputation',
    description: 'AI workflows that handle the repetitive work so your team can focus on closing.',
    deliverables: ['Workflow audit', 'AI agents', 'CRM automation'],
    icon: Bot,
  },
  {
    slug: 'google-ads-agency',
    name: 'Google Ads Agency',
    category: 'growth',
    description: 'Search campaigns built to capture existing demand and cut cost per acquisition.',
    deliverables: ['Search campaigns', 'Bid strategy', 'Conversion tracking'],
    icon: Target,
  },
  {
    slug: 'seo-services',
    name: 'SEO Services',
    category: 'growth',
    description: 'Technical, on-page, and local SEO that compounds into steady organic traffic.',
    deliverables: ['Technical SEO', 'On-page SEO', 'Local SEO'],
    icon: Search,
  },
  {
    slug: 'ai-seo-services',
    name: 'AI SEO Services',
    category: 'growth',
    description: 'AI-assisted research and content systems that scale rankings without scaling headcount.',
    deliverables: ['AI keyword research', 'Content systems', 'Answer-engine optimization'],
    icon: SearchCheck,
  },
];

/**
 * Slugs that already have a dedicated detail page at `/service/<slug>`.
 * Cards for these become links; the rest stay presentational until built.
 */
export const SERVICE_DETAIL_SLUGS: string[] = [
  'social-media-marketing',
  'application-development',
  'content-writing',
  'online-reputation-management',
  'graphic-designing',
  'google-my-business',
  'web-development',
  'web-designing',
  'email-marketing',
  'video-editing',
  'influencer-marketing',
  'ai-automation',
  'google-ads-agency',
  'seo-services',
  'ai-seo-services',
];

/** Hero intro paragraph. */
export const SERVICES_INTRO =
  'From SEO to application development, every service plugs into the same 5D Growth Framework — so your channels, creative, and technology pull in one direction: revenue.';

/* ------------------------------------------------------------------
   The working month — the four-week engagement loop on /services
   ------------------------------------------------------------------ */

export interface WorkWeek {
  week: string;
  title: string;
  body: string;
  /** Concrete things that ship during the week. */
  ships: string[];
}

export const WORK_WEEK_CYCLE: WorkWeek[] = [
  {
    week: '01',
    title: 'Plan',
    body: 'The month opens on one strategy call. Priorities are set against pipeline — not against hours, or deliverables ticked off a checklist.',
    ships: ['Strategy call', 'Priority list', 'Build order'],
  },
  {
    week: '02',
    title: 'Ship',
    body: 'The build order goes live across every discipline at once, so campaigns, content, and site changes land as one motion instead of four separate handoffs.',
    ships: ['Campaigns live', 'Content published', 'Site changes'],
  },
  {
    week: '03',
    title: 'Read',
    body: 'Performance is read at the source: which channels, pages, and assets actually put revenue in the pipeline — and which only moved traffic.',
    ships: ['Revenue report', 'Channel comparison', 'Waste list'],
  },
  {
    week: '04',
    title: 'Prune',
    body: 'What stalled gets cut. What moved gets more budget and more craft. The next cycle starts from evidence, not instinct.',
    ships: ['Budget shifts', 'Creative refresh', 'Next-cycle plan'],
  },
];

/** Always-on parts of the engagement, listed beside the week ledger. */
export const WORK_MONTH_INCLUDES: { title: string; body: string }[] = [
  { title: 'One plan', body: 'Every discipline works to the same priority list.' },
  { title: 'One build order', body: 'Channels, creative, and site changes ship together.' },
  { title: 'One readout', body: 'Pipeline and revenue traced back to the work.' },
];

/** Closing CTA copy. */
export const SERVICES_CTA = {
  title: 'Not Sure Which Services You Need?',
  body: 'Share your website and goals, and we’ll return a free Growth Audit showing which services will move the needle first — and which can wait.',
} as const;

/* ------------------------------------------------------------------
   Discipline narrative — the sticky scroll story on /services
   ------------------------------------------------------------------ */

export interface DisciplineStory {
  id: ServiceCategoryId;
  /** Oversized ghost numeral shown in the sticky console. */
  numeral: string;
  tagline: string;
  blurb: string;
}

export const DISCIPLINE_STORY: DisciplineStory[] = [
  {
    id: 'growth',
    numeral: '01',
    tagline: 'Demand, engineered.',
    blurb:
      'Search, social, and paid media run as one demand engine — every campaign measured against pipeline and revenue, never vanity metrics.',
  },
  {
    id: 'creative',
    numeral: '02',
    tagline: 'Content that converts.',
    blurb:
      'Copy, design, and video built from the same strategy, so every asset sells the same promise in the customer’s own language.',
  },
  {
    id: 'web',
    numeral: '03',
    tagline: 'Experiences built to sell.',
    blurb:
      'Websites and apps engineered as the conversion layer of the system — fast, persuasive, and wired to capture every lead we generate.',
  },
  {
    id: 'reputation',
    numeral: '04',
    tagline: 'Trust, compounding.',
    blurb:
      'Reviews, listings, and AI-readiness managed continuously, so the moment a buyer checks you out, the answer is already yes.',
  },
];

/* ------------------------------------------------------------------
   Goal matcher — "start with your outcome" interactive
   ------------------------------------------------------------------ */

export interface ServiceGoal {
  id: string;
  label: string;
  /** Compact label for preset chips on the build sheet. */
  short: string;
  icon: LucideIcon;
  note: string;
  /** Recommended service slugs, in suggested order. */
  slugs: string[];
}

export const SERVICE_GOALS: ServiceGoal[] = [
  {
    id: 'leads',
    label: 'More qualified leads',
    short: 'More leads',
    icon: Target,
    note: 'Capture demand that already exists, then turn the website into the closest thing to a salesperson you own.',
    slugs: ['google-ads-agency', 'seo-services', 'web-development'],
  },
  {
    id: 'local',
    label: 'Dominate my local market',
    short: 'Local market',
    icon: MapPin,
    note: 'Own the map pack and the reviews beneath it, so local buyers choose you before they ever call.',
    slugs: ['google-my-business', 'online-reputation-management', 'seo-services'],
  },
  {
    id: 'brand',
    label: 'A brand that looks the part',
    short: 'Brand look',
    icon: Palette,
    note: 'One visual and verbal identity across every channel — designed to make trust the default reaction.',
    slugs: ['graphic-designing', 'social-media-marketing', 'video-editing'],
  },
  {
    id: 'launch',
    label: 'Launch a site or app',
    short: 'Launch a site',
    icon: Rocket,
    note: 'From first wireframe to live product, built around the way your customers actually behave.',
    slugs: ['web-designing', 'web-development', 'application-development'],
  },
  {
    id: 'ai',
    label: 'Scale with AI & automation',
    short: 'AI & automation',
    icon: Bot,
    note: 'Put the repetitive work on rails and surface in AI answers, so growth stops costing more hours.',
    slugs: ['ai-automation', 'ai-seo-services', 'content-writing'],
  },
];
