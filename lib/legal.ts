import type { Block } from './insights';
import { site } from './content';

// DRAFT legal copy. TechBridge must have these reviewed by a qualified adviser before launch.
const addr = `${site.legalName}, ${site.address.street}, ${site.address.city} ${site.address.postcode}`;

export const legal: Record<'privacy' | 'cookies' | 'terms', { title: string; seoTitle: string; desc: string; updated: string; body: Block[] }> = {
  privacy: {
    title: 'Privacy policy',
    seoTitle: 'Privacy Policy | TechBridge',
    desc: 'How TechBridge Consultancy collects, uses and protects personal data under the UK GDPR and the Data Protection Act 2018.',
    updated: 'November 2026',
    // Client-supplied policy (Techbridge-Privacy-Policy.pdf, 21 Nov 2026).
    body: [
      {
        p: [
          `${site.legalName} (“TechBridge”, “we”, “us”) is the data controller for personal data about our clients, prospective clients, suppliers, associates and website visitors. When we process data on a client’s behalf during a project, we act as a data processor under a written agreement with that client. We comply with the UK GDPR and the Data Protection Act 2018.`,
        ],
      },
      {
        h: '1. Who we are and how to contact us',
        p: [
          `${site.legalName}, company number ${site.companyNumber}, registered office: ${site.address.street}, ${site.address.city} ${site.address.postcode}.`,
          `Email: ${site.email}. ICO registration number: ${site.ico.number}.`,
        ],
      },
      {
        h: '2. What we collect',
        list: [
          { t: 'Business contact details', d: 'Name, job title, organisation, email and phone.' },
          { t: 'Client and project information', d: 'Contracts, correspondence, meeting notes and invoices.' },
          { t: 'Associates and suppliers', d: 'Contact details, CV, qualifications, right-to-work and bank details for payment.' },
          { t: 'Website data', d: 'Enquiry forms, cookies and analytics data.' },
          { t: 'Client systems data', d: 'During cloud, DevOps or security (VAPT) work we may access personal data held in client systems. We process it only on the client’s written instructions.' },
        ],
      },
      {
        h: '3. Why we use it and our lawful basis',
        list: [
          { t: 'Responding to enquiries and preparing proposals or bids', d: 'Legitimate interests; steps before a contract.' },
          { t: 'Delivering services and managing client relationships', d: 'Contract.' },
          { t: 'Engaging and paying associates and suppliers', d: 'Contract; legal obligation.' },
          { t: 'Accounting, tax and legal compliance', d: 'Legal obligation.' },
          { t: 'Security of our systems and services', d: 'Legitimate interests.' },
          { t: 'Business updates and marketing', d: 'Legitimate interests (business contacts) or consent; you can opt out at any time.' },
        ],
      },
      {
        h: '4. Who we share it with',
        list: [
          { t: 'Associates and subcontractors', d: 'Those delivering a project, under confidentiality and data protection terms.' },
          { t: 'IT and cloud providers', d: 'Trusted providers (for example Microsoft Azure and AWS) that host our systems.' },
          { t: 'Professional advisers', d: 'Our accountants, insurers and professional advisers.' },
          { t: 'Public sector buyers', d: 'Buyers and procurement portals when we submit bids.' },
          { t: 'Authorities', d: 'Where the law requires it.' },
        ],
      },
      { p: ['We never sell personal data.'] },
      {
        h: '5. International transfers',
        p: ['Some providers may process data outside the UK. Where they do, we use UK adequacy regulations or the ICO’s International Data Transfer Agreement (IDTA) or Addendum.'],
      },
      {
        h: '6. How long we keep it',
        list: [
          { t: 'Client, contract and financial records', d: '6 years after the contract ends.' },
          { t: 'Enquiries that do not become clients', d: '12 months.' },
          { t: 'Associate CVs and details', d: '2 years after last engagement.' },
          { t: 'Client systems data and VAPT findings', d: 'Returned or securely deleted at the end of the project, as agreed with the client.' },
        ],
      },
      {
        h: '7. How we protect it',
        p: ['We use access controls, multi-factor authentication, encryption and least-privilege access, in line with Cyber Essentials. Security testing is carried out only with written client authorisation. We report qualifying breaches to the ICO within 72 hours and notify affected clients without undue delay.'],
      },
      {
        h: '8. Your rights',
        p: ['You have the right to: access your data; have it corrected; have it erased; restrict or object to its use (including direct marketing, at any time); data portability; and to withdraw consent where we rely on it. We will respond within one month. There is no charge in most cases.'],
      },
      {
        h: '9. Cookies',
        p: ['We use essential cookies to run our website and, only with your consent, analytics cookies. You can change your choice at any time through the cookie banner. See our cookie policy for details.'],
      },
      {
        h: '10. Complaints',
        p: [
          `Please contact us first at ${site.email} so we can help.`,
          'You also have the right to complain to the Information Commissioner’s Office (ICO): ico.org.uk/make-a-complaint or 0303 123 1113.',
        ],
      },
      {
        h: '11. Changes',
        p: ['We may update this policy. The latest version is always on our website.'],
      },
    ],
  },
  cookies: {
    title: 'Cookie policy',
    seoTitle: 'Cookie Policy | TechBridge',
    desc: 'How TechBridge uses cookies on this website and how to manage your preferences.',
    updated: 'October 2026',
    body: [
      { p: ['Cookies are small files stored on your device when you visit a website. We use as few as possible, and only use non-essential cookies with your consent.'] },
      {
        h: 'Cookies we use',
        list: [
          { t: 'Essential', d: 'Needed for the site to work, including remembering your cookie preference. These cannot be switched off.' },
          { t: 'Analytics (optional)', d: 'Help us understand how visitors use the site so we can improve it. Only set if you choose “Accept all”.' },
        ],
      },
      {
        h: 'Managing your preferences',
        p: [
          'You can change your choice at any time by clearing this site’s data in your browser, which will show the cookie banner again. You can also block cookies in your browser settings, although some features may not work as expected.',
        ],
      },
      { h: 'Contact', p: [`Questions about cookies? Email ${site.email}.`] },
    ],
  },
  terms: {
    title: 'Terms of use',
    seoTitle: 'Terms of Use | TechBridge',
    desc: 'The terms that apply when you use the TechBridge Consultancy website.',
    updated: 'October 2026',
    body: [
      { p: [`These terms apply to your use of this website, operated by ${site.legalName}. By using the site, you accept them. Our consulting services are provided under separate written agreements.`] },
      {
        h: 'Using this website',
        p: ['You may view and share content from this site for personal or internal business use. You must not misuse the site, attempt to gain unauthorised access, or interfere with its operation.'],
      },
      {
        h: 'Information on this site',
        p: ['Content is provided for general information and does not constitute professional advice for your specific situation. We aim to keep it accurate and up to date but make no guarantees. Contact us for advice tailored to your organisation.'],
      },
      {
        h: 'Intellectual property',
        p: ['The content, design and branding on this site belong to TechBridge or our licensors. Third-party names and logos belong to their respective owners.'],
      },
      {
        h: 'Liability',
        p: ['To the extent permitted by law, we are not liable for any loss arising from use of this website. Nothing in these terms limits liability that cannot be limited under English law.'],
      },
      { h: 'Governing law', p: ['These terms are governed by the laws of England and Wales.'] },
      { h: 'Contact', p: [`${addr}. Email: ${site.email}.`] },
    ],
  },
};
