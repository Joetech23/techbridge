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
  /** Real projects get a detail page at /case-studies/[slug]. */
  slug?: string;
  detail?: CaseDetail;
};

export type CaseDetail = {
  overview: string;
  about: string[];
  brief: string[];
  built: { t: string; d: string }[];
  status: string;
  /** Measured outcomes, shown as "Results at launch". */
  results?: string[];
  technologies: string[];
  /** Service slugs from lib/services.ts. */
  services: string[];
};

export const cases: CaseItem[] = [
  // Real client work.
  {
    client: 'Princess Luxe Studio',
    sector: 'SME & Enterprise',
    service: 'Web & Digital',
    serviceLabel: 'Web & Digital · Hair & beauty',
    title: 'A booking website and self-service admin for Princess Luxe Studio, a Colchester braider',
    summary: 'A price builder, booking requests and a phone-first admin she uses to manage bookings, prices, photos and reviews herself.',
    image: '/cases/princess-luxe.jpg',
    url: 'https://princessluxestudio.co.uk/',
    slug: 'princess-luxe-studio-booking-website',
    // From the project case study (December 2026).
    detail: {
      overview: 'A mobile-first website where clients price their exact style and send a booking request, with a private admin she runs from her phone to manage bookings, prices, photos and reviews.',
      about: [
        'Princess Luxe Studio is a solo hair braider in Colchester, run by Scholastica Okunwaye, offering braids, curls and locs with a home-service option.',
        'She works on set days only, Wednesday, Friday, Saturday and Sunday, and was taking bookings through Instagram and WhatsApp messages, with prices spread across chats and posts.',
      ],
      brief: [
        'Most visitors arrive on a phone from Instagram or TikTok, so the site had to feel at home on a small screen and load fast on mobile data.',
        'The pricing is detailed: seven styles, each with its own sizes, lengths and extras, plus an optional £20 home-service fee and a 20% deposit. Clients needed an exact total before booking, and had to agree to her booking policies every time.',
        'She also wanted to stay in control, changing her own photos and prices from her phone, on budget shared hosting.',
      ],
      built: [
        { t: 'A seven-page website', d: 'Home, Services & Prices, Gallery, Booking Policies, Reviews, Book and Contact, with a Book Now button and a floating WhatsApp button on every page.' },
        { t: 'A price builder clients can trust', d: 'Clients pick size, length and extras, and the total, deposit and cash balance update instantly. One source of prices feeds every page, and automated tests check the maths.' },
        { t: 'Booking requests that fit how she works', d: 'A structured request with style, size, length, a preferred working day and agreement to her policies. Each arrives in her admin with a reference number and a one-tap WhatsApp reply.' },
        { t: 'An admin designed as her appointment book', d: 'Today, Bookings, Reviews, Services and Photos sections in her own brand, with a bottom tab bar on phones so everything is in thumb reach.' },
        { t: 'Built for a non-technical owner', d: 'Phone photos are resized and converted to web-ready images automatically, with location data removed, and website updates never overwrite her prices, photos, bookings or reviews.' },
        { t: 'Responsible practice', d: 'Genuine reviews only, published with the reviewer’s consent in line with the Digital Markets, Competition and Consumers Act 2024, and no children’s faces anywhere on the site.' },
      ],
      results: [
        '7 public pages and 5 admin sections, all usable on a phone.',
        'Mobile Lighthouse scores of 91 to 96 on key pages.',
        '63 automated tests passing.',
        'She updates her prices, styles, photos, reviews and bookings herself, with no developer involved.',
        'Every booking request arrives with the style, size, length, preferred date and agreement to her policies, instead of scattered messages.',
      ],
      status: 'Live at princessluxestudio.co.uk since December 2026.',
      technologies: ['Laravel 13', 'PHP 8.4', 'SQLite', 'Tailwind CSS 4', 'Vite', 'Shared cPanel hosting'],
      services: ['web-digital'],
    },
  },
  {
    client: 'FastTrack Team Logistics',
    sector: 'SME & Enterprise',
    service: 'Web & Digital',
    serviceLabel: 'Web & Digital · Logistics',
    title: 'A quote-first website for FastTrack Team Logistics, a London removals firm',
    summary: 'Postcode quote form, WhatsApp photo quotes, move tracking by reference and an on-site chat assistant, across nine services.',
    image: '/cases/fasttrack.jpg',
    url: 'https://fstremoval.co.uk/',
    slug: 'fasttrack-team-logistics-website',
    // Drafted from the live site (Nov 2026). The brief needs confirming with the client.
    detail: {
      overview: 'A website built around one job: getting someone who is moving from their first visit to a fixed quote as quickly as possible, on whichever channel suits them.',
      about: [
        'FastTrack Team Logistics is a removals, storage and pallet delivery company based in the South East. Its crews move homes, offices and students across London, Croydon, Bromley and the surrounding towns, and it delivers palletised freight across the UK.',
        'It offers nine services, from same-day man and van jobs to white-glove moves for pianos, antiques and fine art.',
      ],
      brief: [
        'Most people compare several removal firms before they book, and they want a price quickly. The site needed to make asking for a quote effortless, explain clearly what each service covers, and reassure customers that their belongings and their moving day are in safe hands.',
      ],
      built: [
        { t: 'A two-minute quote', d: 'A from and to postcode form on the homepage starts a free, fixed-quote request, with no obligation.' },
        { t: 'Photo quotes on WhatsApp', d: 'Customers can send photos or a short video of their rooms instead of booking a home survey.' },
        { t: 'Move tracking', d: 'Customers follow their move from booked to delivered using their reference number.' },
        { t: 'Chat assistant', d: 'An on-site assistant answers common questions at any hour and points people towards a quote.' },
        { t: 'Service and area pages', d: 'A clear page for each of the nine services and the areas covered, so customers find what fits their move.' },
        { t: 'Reasons to trust', d: 'Reviews, insurance cover, moving guides and FAQs, with analytics and advertising cookies set only with consent.' },
      ],
      status: 'Live at fstremoval.co.uk.',
      technologies: ['PHP', 'LiteSpeed hosting', 'WhatsApp click-to-chat'],
      services: ['web-digital'],
    },
  },
  {
    client: 'Hostby',
    sector: 'SME & Enterprise',
    service: 'Web & Digital',
    serviceLabel: 'Web & Digital · Marketplace',
    title: 'Hostby: a marketplace for booking verified event MCs',
    summary: 'MC profiles, protected on-platform consultations, booking agreements, tracked deposit and balance payments, and post-event reviews. In user acceptance testing.',
    image: '/cases/hostby.jpg',
    slug: 'hostby-mc-marketplace',
    // Drafted from the UAT site (Nov 2026). The brief needs confirming with the client.
    detail: {
      overview: 'A marketplace where people planning weddings, corporate events and celebrations can find, vet and book a verified MC, with the conversation, agreement and payment kept in one place.',
      about: [
        'Hostby connects event hosts and MCs with people planning weddings, corporate events, birthdays, awards, conferences, charity events and festivals.',
        'MCs list the events they host, the languages they speak, their rates and their availability. Clients browse, shortlist and book.',
      ],
      brief: [
        'Booking an MC often happens over personal messages and bank transfers, with little protection for either side if plans change. Hostby needed a platform that protects both the client and the MC, from the first message to the final payment.',
      ],
      built: [
        { t: 'Public discovery', d: 'MC profiles showing event types, languages, rates, typical reply times, availability and video.' },
        { t: 'Protected consultation', d: 'Clients unlock an on-platform conversation when they are ready, so contact details stay private until a booking is made.' },
        { t: 'Booking agreements', d: 'The agreement, messages and payment state sit together in one place.' },
        { t: 'Payment protection', d: 'Deposit, balance and completion stages that both sides can see and check.' },
        { t: 'Reviews', d: 'Feedback after each event feeds back into how MCs are discovered.' },
        { t: 'Two journeys', d: 'A Discovery Pass for clients and a separate sign-up journey for MCs.' },
      ],
      status: 'In user acceptance testing ahead of launch.',
      technologies: ['Next.js', 'React', 'AWS CloudFront'],
      services: ['web-digital'],
    },
  },
  // Sample stories from the design handoff. Replace with real client case studies (proposal §06, Day 1).
  { sector: 'Public Sector', service: 'Cloud', serviceLabel: 'AWS · Cloud migration', title: 'Moving a council’s legacy services to AWS, one workload at a time', image: img.thames },
  { sector: 'Financial Services', service: 'Security', serviceLabel: 'VAPT · Cybersecurity', title: 'Penetration testing ahead of a regulatory audit', image: img.glass },
  { sector: 'SME & Enterprise', service: 'Managed IT', serviceLabel: 'Managed IT', title: 'A service desk and Microsoft 365 rollout for a growing firm', image: img.teamHuddle },
  { sector: 'SME & Enterprise', service: 'Data & AI', serviceLabel: 'Data, AI & ML', title: 'An AI knowledge base for internal support teams', image: img.monitoring },
];

export const caseHref = (cs: CaseItem) => (cs.slug ? `/case-studies/${cs.slug}` : '/contact');
export const caseBySlug = (slug: string) => cases.find((c) => c.slug === slug);

export const caseSectors = ['All', 'Public Sector', 'Financial Services', 'SME & Enterprise'] as const;
export const caseServices = ['All services', 'Web & Digital', 'Cloud', 'Security', 'Managed IT', 'Data & AI'] as const;
