import { img } from './content';

export type CaseItem = {
  sector: string;
  service: string;
  serviceLabel: string;
  title: string;
  image: string;
  /** Client name, for real projects. */
  client?: string;
  /** One-line summary of what was built. Sample stories leave this empty and show a placeholder note. */
  summary?: string;
  /** Live site. Leave empty for sites still in testing. */
  url?: string;
};

export const cases: CaseItem[] = [
  // Real client work (November 2026).
  {
    client: 'FastTrack Team Logistics',
    sector: 'SME & Enterprise',
    service: 'Web & Digital',
    serviceLabel: 'Web & Digital · Logistics',
    title: 'A quote-first website for FastTrack Team Logistics, a London removals firm',
    summary: 'Postcode quote form, WhatsApp photo quotes, move tracking by reference and an on-site chat assistant, across nine services.',
    image: '/cases/fasttrack.jpg',
    url: 'https://fstremoval.co.uk/',
  },
  {
    client: 'Hostby',
    sector: 'SME & Enterprise',
    service: 'Web & Digital',
    serviceLabel: 'Web & Digital · Marketplace',
    title: 'Hostby: a marketplace for booking verified event MCs',
    summary: 'MC profiles, protected on-platform consultations, booking agreements, tracked deposit and balance payments, and post-event reviews. In user acceptance testing.',
    image: '/cases/hostby.jpg',
  },
  // Sample stories from the design handoff. Replace with real client case studies (proposal §06, Day 1).
  { sector: 'Public Sector', service: 'Cloud', serviceLabel: 'AWS · Cloud migration', title: 'Moving a council’s legacy services to AWS, one workload at a time', image: img.thames },
  { sector: 'Financial Services', service: 'Security', serviceLabel: 'VAPT · Cybersecurity', title: 'Penetration testing ahead of a regulatory audit', image: img.glass },
  { sector: 'SME & Enterprise', service: 'Managed IT', serviceLabel: 'Managed IT', title: 'A service desk and Microsoft 365 rollout for a growing firm', image: img.teamHuddle },
  { sector: 'SME & Enterprise', service: 'Data & AI', serviceLabel: 'Data, AI & ML', title: 'An AI knowledge base for internal support teams', image: img.monitoring },
];

export const caseSectors = ['All', 'Public Sector', 'Financial Services', 'SME & Enterprise'] as const;
export const caseServices = ['All services', 'Web & Digital', 'Cloud', 'Security', 'Managed IT', 'Data & AI'] as const;
