import type { MetadataRoute } from 'next';
import { site } from '@/lib/content';
import { cases } from '@/lib/cases';
import { industries } from '@/lib/industries';
import { posts } from '@/lib/insights';
import { showCareers, showPartners } from '@/lib/nav';
import { plansPublic } from '@/lib/plans';
import { services } from '@/lib/services';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const paths = [
    '',
    '/about',
    '/team',
    ...(showPartners ? ['/accreditations'] : []),
    ...(showCareers ? ['/careers'] : []),
    '/contact',
    ...(plansPublic ? ['/plans'] : []),
    '/case-studies',
    ...cases.flatMap((c) => (c.slug ? [`/case-studies/${c.slug}`] : [])),
    '/insights',
    ...services.map((s) => `/services/${s.slug}`),
    ...industries.map((i) => `/industries/${i.slug}`),
    ...posts.map((p) => `/insights/${p.slug}`),
    '/privacy',
    '/cookies',
    '/terms',
  ];
  return paths.map((p) => ({ url: `${site.url}${p}`, lastModified: now, priority: p === '' ? 1 : p.startsWith('/services') ? 0.8 : 0.6 }));
}