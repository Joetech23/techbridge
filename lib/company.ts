export const values = [
  { icon: 'compass', title: 'Honest advice', desc: 'We tell you what we’d do in your position, whether or not we’re the right fit for the work.' },
  { icon: 'shield', title: 'Secure by design', desc: 'Security and governance are part of every design decision, not an add-on at the end.' },
  { icon: 'scale', title: 'One accountable team', desc: 'The people who plan your systems help build and run them, so nothing falls between suppliers.' },
  { icon: 'flask', title: 'Prove it first', desc: 'Proof of concepts and phased plans mean you see results before you commit big budgets.' },
] as const;

export const disciplines = [
  { title: 'Cloud architecture', desc: 'Solutions architects who design, migrate and review platforms on AWS, Azure and Google Cloud.' },
  { title: 'Cyber security', desc: 'Specialists in security monitoring, standards readiness, penetration testing and incident response.' },
  { title: 'Data and AI', desc: 'Engineers who build governed data platforms, dashboards, automation and AI assistants.' },
  { title: 'Managed IT', desc: 'The service desk and engineers who look after users, devices, Microsoft 365 and networks.' },
  { title: 'Digital and web', desc: 'Designers and developers who build websites, e-commerce and digital campaigns.' },
  { title: 'Advisory and delivery', desc: 'Consultants who shape strategy, write business cases and keep programmes on track.' },
];

export type Member = {
  slug: string;
  name: string;
  role: string;
  photo: string;
  /** CSS object-position, to keep the face framed in the 4:5 card. */
  pos: string;
  /** Full profile paragraphs. Members without a bio only appear in the grid. */
  bio?: string[];
  certs: string[];
};

// Photos live in /public/team. Bios supplied by the client; certifications still to come.
export const team: Member[] = [
  {
    slug: 'chidera-dike',
    name: 'Chidera Dike',
    role: 'Senior Customer Success and Technical Account Manager',
    photo: '/team/chidera-dike.jpg',
    pos: '50% 30%',
    bio: [
      'Chidera is TechBridge’s Senior Customer Success and Technical Account Manager, working at the intersection of technology, client strategy and business outcomes. She partners with clients to understand their goals, translate complex technical requirements into clear priorities, and ensure they realise lasting value from their technology investments.',
      'With over 11 years of experience across SaaS, enterprise IT, technical account management, customer success, cloud technologies and technical enablement, Chidera has built her career supporting customers and organisations through complex technology environments. Her experience spans global organisations including Apple and SOTI, with technical expertise across cloud computing and AWS, networking, APIs, mobility and device management, data and AI. With a BSc in Biochemistry, she also brings an analytical, problem-solving mindset to the way she approaches technology and client challenges.',
      'At TechBridge, Chidera supports clients throughout the customer lifecycle, from onboarding and adoption to technical strategy, stakeholder management and ongoing success, working closely with technical teams to connect cloud, security and data solutions to meaningful business outcomes. She is passionate about building trusted client relationships, simplifying complexity and ensuring technology delivers measurable, long-term value.',
    ],
    certs: [],
  },
  {
    slug: 'jummai-afolabi',
    name: 'Jummai Afolabi',
    role: 'Business & Product Strategy Consultant',
    photo: '/team/jummai-afolabi.jpg',
    pos: '50% 22%',
    bio: [
      'Jummai Afolabi is a Business & Product Strategy Consultant with over 17 years’ experience spanning technology delivery, business transformation, operational improvement and strategic consulting across UK and international organisations. She brings a strong ability to translate complex business objectives into practical technology, product and transformation strategies, working across business and technical teams to define priorities, shape solutions and establish delivery roadmaps.',
      'Her experience includes product ownership, Agile delivery, requirements discovery, stakeholder engagement, operating-model design, governance, market expansion and continuous improvement, supported by an MBA in Business Administration, Agile Project Management training and AWS Cloud Practitioner certification.',
      'At TechBridge, Jummai provides strategic direction across business and product development, helping clients move from business challenge and opportunity identification through to technology-enabled solutions and measurable outcomes. Her background includes establishing and growing a consulting operation in Nigeria, developing market-entry and growth strategies, translating executive priorities into transformation programmes, and building governance and operating models for sustainable growth.',
      'More recently, she has led product-focused discovery, backlog prioritisation, platform enhancement and cross-functional technology delivery, balancing customer needs, commercial objectives and technical constraints. This combination of strategic thinking, commercial awareness and hands-on technology delivery enables her to help TechBridge clients define the right problems, shape the right products and build practical strategies for delivering sustainable business value.',
    ],
    certs: ['AWS Cloud Practitioner'],
  },
  {
    slug: 'melanie-ngerem',
    name: 'Melanie Ngerem',
    role: 'Partner Alliance Advisor',
    photo: '/team/melanie-ngerem.jpg',
    pos: '50% 25%',
    bio: [
      'Mel is responsible for building and growing TechBridge’s relationships with technology partners, training providers, community organisations and industry bodies.',
      'With over five years of experience in partnerships, business development and stakeholder management, Mel specialises in creating alliances that deliver shared value, from joint initiatives and referral partnerships to programmes that open doors for clients and learners. Mel is known for a collaborative, relationship-first approach and for turning initial conversations into lasting, productive partnerships.',
      'At TechBridge, Mel’s advisory role helps the sales and client teams align partnerships with client needs, extending the company’s reach and delivering greater impact.',
    ],
    certs: [],
  },
  {
    slug: 'calvin-agu',
    name: 'Calvin Agu',
    role: 'Lead Delivery Manager, Agile Transformation',
    photo: '/team/calvin-agu.jpg',
    pos: '40% 30%',
    bio: [
      'Calvin Agu is an Agile Delivery Lead specialising in AWS data platforms and other complex technology programmes. He brings together technical teams, research, delivery partners and business stakeholders to coordinate delivery, manage dependencies and strengthen operational readiness.',
      'His experience includes supporting cloud and data-platform delivery, with a focus on clear governance, risk management, research and integration testing. Calvin combines practical delivery leadership with Agile coaching to improve collaboration, build team capability and keep delivery aligned with business priorities.',
    ],
    certs: [],
  },
  {
    slug: 'kaustuv-prajapati',
    name: 'Kaustuv Prajapati',
    role: 'Technical Lead Consultant',
    photo: '/team/kaustuv-prajapati.jpeg',
    pos: '50% 30%',
    bio: [
      'Kaustuv Prajapati is a London-based AWS DevOps and Platform Engineer with over six years of experience in cloud infrastructure, CI/CD, Kubernetes platforms and infrastructure automation.',
      'He specialises in AWS, Terraform, GitHub Actions, GitLab CI, Linux operations and platform security, with experience supporting regulated and customer-facing environments.',
    ],
    certs: [],
  },
  {
    slug: 'sandra-amah',
    name: 'Sandra Amah',
    role: 'Project Manager and Software Quality Assurance',
    photo: '/team/sandra-amah.jpg',
    pos: '50% 50%',
    bio: [
      'Sandra Amah is an accomplished Project Manager and Software Quality Assurance professional with over six years of experience (since 2020) leading technology, digital transformation and business improvement initiatives. Sandra has successfully managed cross-functional projects from concept to delivery, ensuring alignment with strategic objectives while maintaining excellence in quality, governance and stakeholder engagement.',
      'Sandra’s expertise spans project management, software quality assurance, business analysis, Agile and Waterfall delivery, risk management, process optimisation and ISO management systems, including quality, information security, business continuity and IT service management. Sandra is passionate about helping organisations improve operational efficiency, strengthen compliance and deliver innovative, customer-focused solutions.',
    ],
    certs: [],
  },
  {
    slug: 'john-mulligan',
    name: 'John Mulligan',
    role: 'Client Engagement, Sales and Marketing Advisor',
    photo: '/team/john-mulligan.png',
    pos: '50% 18%',
    bio: [
      'John is TechBridge’s Client Engagement, Sales and Marketing Advisor. He works closely with clients to understand their needs and make sure every engagement delivers real value.',
      'With over ten years of experience in sales, business development and client relationship management, John specialises in building lasting client relationships, identifying growth opportunities and developing marketing strategies that connect businesses with the right audiences. He is known for his approachable, client-focused style and his commitment to clear communication at every stage of a project.',
      'At TechBridge, John leads client engagement and supports the growth of the company’s sales and marketing activity, helping organisations get the most from their technology and consulting partnerships.',
      'Outside work, John enjoys playing hockey.',
    ],
    certs: [],
  },
  {
    slug: 'ud-eke',
    name: 'UD Eke',
    role: 'Head of Women in Tech',
    photo: '/team/ud-eke.jpg',
    pos: '50% 56%',
    bio: [
      'UD Eke leads the Women in Tech programme at TechBridge, championing greater representation, opportunity and progression for women across the technology sector.',
      'With over six years of experience in technology consulting, mentoring and community engagement, UD is passionate about breaking down barriers to entry and helping women build confident, successful careers in tech. UD’s work focuses on mentoring, career development, networking initiatives and partnerships with organisations committed to diversity and inclusion.',
      'At TechBridge, UD leads programmes that support women at every stage, from those taking their first steps into technology to experienced professionals moving into leadership roles. UD believes a more diverse tech industry is a stronger, more innovative one.',
    ],
    certs: [],
  },
];

export const platformPartners = [
  { name: 'Amazon Web Services', desc: 'Cloud architecture, migration and Well-Architected Reviews. Our flagship practice.' },
  { name: 'Microsoft Azure', desc: 'Workload design and migration for organisations invested in the Microsoft ecosystem.' },
  { name: 'Google Cloud', desc: 'Architecture and data workloads where Google Cloud is the right fit.' },
  { name: 'Microsoft 365', desc: 'Deployment, security configuration and day-to-day management.' },
];

export const standards = [
  { name: 'Cyber Essentials', desc: 'The UK government-backed baseline of five technical security controls.' },
  { name: 'Cyber Essentials Plus', desc: 'The same controls, independently tested by an assessor.' },
  { name: 'ISO/IEC 27001', desc: 'The international standard for information security management systems.' },
  { name: 'UK GDPR', desc: 'Data protection obligations designed into systems and processes.' },
];

// TechBridge's certifications, from the badges the client sent (December 2026).
export const accreditations: { name: string; desc: string; logo: string }[] = [
  { name: 'AWS Certified Solutions Architect – Professional', desc: 'Amazon Web Services’ advanced certification for designing secure, resilient architectures on AWS.', logo: '/accreditations/aws-sap.png' },
  { name: 'Certified Kubernetes Administrator (CKA)', desc: 'The Cloud Native Computing Foundation certification for installing, running and securing Kubernetes clusters.', logo: '/accreditations/cka.png' },
  { name: 'HashiCorp Certified Terraform Associate', desc: 'HashiCorp’s certification for infrastructure as code with Terraform, used to build and change cloud environments safely and repeatably.', logo: '/accreditations/terraform.png' },
];

export const careerPerks = [
  { icon: 'flask', title: 'Real client projects', desc: 'Work on live cloud, security, data and web projects, not practice exercises.' },
  { icon: 'compass', title: 'Learn from consultants', desc: 'Work alongside experienced architects and engineers, and see how good projects are run.' },
  { icon: 'scale', title: 'Flexible commitment', desc: 'Project-based roles that fit around study or other work.' },
  { icon: 'shield', title: 'Build your portfolio', desc: 'Leave with work you can talk about and references from the people you worked with.' },
] as const;

// Career and training tracks from Paschal (WhatsApp, 15 Oct 2026). Used by the job board and application form.
export const careerTracks = [
  'AWS Solutions Architect',
  'AWS DevOps Engineering',
  'Cybersecurity & Ethical Hacking',
  'Healthcare Data Analysis',
  'AI & Machine Learning',
  'Data Governance',
  'Business Analyst',
  'Project Management',
];

// Engagement types from Paschal (16 Oct 2026); they replace the graduate scheme and internship
// and double as the job board's filter checkboxes. Every opening covers all career tracks.
export const jobTypes = [
  'Contract placements',
  'Freelance project roles',
  'Independent contractor engagements',
  'Project-based assignments',
  'Consultancy engagements',
  'Statement of Work (SoW) projects',
  'Self-employed work experience',
  'Fixed-term contract projects',
] as const;
export type JobType = (typeof jobTypes)[number];

// Openings shown on /careers. Confirm location and remote status with DGCL; the job board picks up changes here.
const openingDescs: Record<JobType, string> = {
  'Contract placements': 'Contract roles placed with client teams, working on live cloud, security, data and delivery projects for an agreed term.',
  'Freelance project roles': 'Flexible project roles for freelancers who want to apply their skills to real client work alongside our consultants.',
  'Independent contractor engagements': 'Engagements for independent contractors, scoped around clear outcomes and delivered with the support of our team.',
  'Project-based assignments': 'Assignments tied to a single project, from discovery and design through to delivery and handover.',
  'Consultancy engagements': 'Join our consultants on client engagements, advising on and delivering technology, security and data work.',
  'Statement of Work (SoW) projects': 'Projects delivered against an agreed Statement of Work, with defined scope, deliverables and timelines.',
  'Self-employed work experience': 'Build hands-on experience on client projects while working on a self-employed basis.',
  'Fixed-term contract projects': 'Fixed-term contracts on defined projects, with a clear start date, end date and set of deliverables.',
};

export const opportunities: {
  slug: string;
  title: string;
  type: JobType;
  location: string;
  remote: boolean;
  desc: string;
  areas: string[];
}[] = jobTypes.map((t) => ({
  slug: t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
  title: t,
  type: t,
  location: 'London',
  remote: false,
  desc: openingDescs[t],
  areas: careerTracks,
}));

// Recruitment and placement section on /careers (structure modelled on castleendconsulting.co.uk,
// wording TechBridge's own; requested by Paschal, 15 Oct 2026).
export const recruitmentServices = [
  {
    title: 'Professional Employment Consulting',
    desc: 'We help technology and financial services teams find people with the right skills, from graduates to experienced specialists.',
  },
  {
    title: 'Explore our Candidate Database',
    desc: 'Graduates, interns and professionals trained across cloud, security, data and delivery. Tell us what you need and we’ll introduce the right people.',
  },
  {
    title: 'For employers across the UK',
    desc: 'Contract, short-term and permanent placements, matched to your team, your budget and your timelines.',
  },
  {
    title: 'Employment Recruiting',
    desc: 'End-to-end recruiting: role scoping, sourcing, screening and interviews, so you only meet candidates who fit.',
  },
];

export const recruitmentProcess = [
  { title: 'Share your CV or role', desc: 'Candidates upload a CV; employers tell us about the role, skills and timelines.' },
  { title: 'We match', desc: 'We review skills and goals on both sides and shortlist the strongest fits.' },
  { title: 'Interview', desc: 'We arrange interviews and support candidates and employers through every stage.' },
  { title: 'Placement and support', desc: 'We confirm the placement and stay in touch to make sure it works for everyone.' },
];

// Real TechBridge figures only. Leave empty until supplied and the counters stay hidden.
// e.g. { value: 120, suffix: '+', label: 'CVs received' }
export const recruitmentStats: { value: number; suffix?: string; label: string }[] = [];

// Real, attributed testimonials only. Leave empty until supplied and the section stays hidden.
export const testimonials: { quote: string; name: string; role: string }[] = [];
