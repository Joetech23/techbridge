import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowDisc, ArrowRight, ArrowUpRight } from '@/components/Icons';
import { CaseCard, Head } from '@/components/page/Cards';
import PageHero from '@/components/page/PageHero';
import Photo from '@/components/Photo';
import { caseBySlug, caseHref, cases } from '@/lib/cases';
import { site } from '@/lib/content';
import { serviceBySlug, serviceHref } from '@/lib/services';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return cases.flatMap((c) => (c.slug ? [{ slug: c.slug }] : []));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cs = caseBySlug((await params).slug);
  if (!cs?.detail) return {};
  const title = `${cs.client} Case Study | TechBridge`;
  return {
    title,
    description: cs.detail.overview,
    alternates: { canonical: caseHref(cs) },
    openGraph: { type: 'article', title, description: cs.detail.overview, url: caseHref(cs), images: [cs.image] },
  };
}

/** Case study detail: overview with key services and technologies, then about, brief, what we built and status. */
export default async function CaseStudyPage({ params }: Props) {
  const cs = caseBySlug((await params).slug);
  if (!cs?.detail) notFound();
  const d = cs.detail;
  const svcs = d.services.map((s) => serviceBySlug(s)).filter((s) => !!s);
  const more = [...cases.filter((c) => c.slug && c.slug !== cs.slug), ...cases.filter((c) => !c.slug)].slice(0, 3);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: cs.title,
    description: d.overview,
    image: `${site.url}${cs.image}`,
    about: cs.client,
    publisher: { '@type': 'Organization', name: site.legalName, logo: { '@type': 'ImageObject', url: `${site.url}/assets/tb-logo.png` } },
    mainEntityOfPage: `${site.url}${caseHref(cs)}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article>
        <PageHero crumbs={[{ label: 'Case studies', href: '/case-studies' }, { label: cs.client ?? 'Case study' }]} label={cs.serviceLabel} title={cs.title} />

        <section className="container cs-overview">
          <div className="cs-overview-main" data-reveal>
            <span className="cs-kicker">Overview</span>
            <p className="cs-lead">{d.overview}</p>
          </div>
          <dl className="cs-meta" data-reveal="right">
            <div>
              <dt>Client</dt>
              <dd>{cs.client}</dd>
            </div>
            <div>
              <dt>Sector</dt>
              <dd>{cs.sector}</dd>
            </div>
            <div>
              <dt>Key services</dt>
              <dd className="chips">
                {svcs.map((s) => (
                  <Link key={s.slug} href={serviceHref(s.slug)}>
                    {s.name}
                  </Link>
                ))}
              </dd>
            </div>
            <div>
              <dt>Technologies</dt>
              <dd>
                <ul className="cs-tech">
                  {d.technologies.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>{d.status}</dd>
            </div>
            {cs.url && (
              <div>
                <a href={cs.url} target="_blank" rel="noopener noreferrer" className="text-link">
                  Visit the site <ArrowUpRight size={12} />
                </a>
              </div>
            )}
          </dl>
        </section>

        <div className="container">
          <figure className="cs-shot" data-reveal>
            <Photo id={cs.image} alt={`${cs.client} homepage`} sizes="(max-width: 1164px) 100vw, 1100px" />
          </figure>
        </div>

        <div className="container cs-body">
          <div className="prose">
            <section data-reveal>
              <span className="cs-kicker">About {cs.client}</span>
              {d.about.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </section>
            <section data-reveal>
              <span className="cs-kicker">The brief</span>
              {d.brief.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </section>
            <section data-reveal>
              <span className="cs-kicker">What we built</span>
              <dl className="prose-list">
                {d.built.map((b) => (
                  <div key={b.t}>
                    <dt>{b.t}</dt>
                    <dd>{b.d}</dd>
                  </div>
                ))}
              </dl>
            </section>
            {d.results?.length ? (
              <section data-reveal>
                <span className="cs-kicker">Results at launch</span>
                <ul className="cs-results">
                  {d.results.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </section>
            ) : null}
            <section data-reveal>
              <span className="cs-kicker">Where it stands</span>
              <p>{d.status}</p>
            </section>
          </div>
        </div>
      </article>

      <section className="container section-pad">
        <Head
          label="More work"
          title="You might also like these."
          side={
            <Link href="/case-studies" className="text-link">
              All case studies <ArrowRight size={12} />
            </Link>
          }
        />
        <div className="case-grid">
          {more.map((m, i) => (
            <CaseCard key={m.title} cs={m} i={i} />
          ))}
        </div>
      </section>

      <section className="container section-pad no-top">
        <div className="cs-cta" data-reveal>
          <h2 className="h2">Planning something similar?</h2>
          <p>Tell us what you want to build and a consultant will be in touch.</p>
          <Link href="/contact" className="btn btn-light">
            Start a conversation <ArrowDisc />
          </Link>
        </div>
      </section>
    </>
  );
}
