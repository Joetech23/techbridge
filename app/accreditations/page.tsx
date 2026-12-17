import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { vars } from '@/components/Icons';
import { Head } from '@/components/page/Cards';
import PageHero from '@/components/page/PageHero';
import { accreditations } from '@/lib/company';
import { showPartners } from '@/lib/nav';

export const metadata: Metadata = {
  title: 'Accreditations | TechBridge',
  description: 'The accreditations TechBridge holds: AWS Certified Solutions Architect – Professional, Certified Kubernetes Administrator (CKA) and HashiCorp Certified Terraform Associate.',
  alternates: { canonical: '/accreditations' },
};

// Only accreditations TechBridge actually holds (client request, December 2026).
export default function AccreditationsPage() {
  if (!showPartners) notFound();
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Company', href: '/about' }, { label: 'Accreditations' }]}
        label="Accreditations"
        title="Accreditations we hold."
        lede="Industry certifications across cloud architecture, Kubernetes and infrastructure as code."
      />

      <section className="container section-pad no-top">
        <Head label="Our accreditations" title="TechBridge accreditations." />
        <div className="partner-grid accred-grid">
          {accreditations.map((a, i) => (
            <div key={a.name} className="partner accred" data-reveal style={vars({ '--d': i * 90 })}>
              <span className="accred-logo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={a.logo} alt={`${a.name} badge`} loading="lazy" />
              </span>
              <span className="partner-name">{a.name}</span>
              <span className="partner-desc">{a.desc}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
