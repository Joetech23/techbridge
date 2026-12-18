import type { Metadata } from 'next';
import PlanPicker from '@/components/PlanPicker';
import PageHero from '@/components/page/PageHero';
import { plansPublic } from '@/lib/plans';

export const metadata: Metadata = {
  title: 'Pick your plan | TechBridge',
  description: 'Monthly, Quarterly and Yearly support plans, or Pay As You Go with every job quoted upfront. Prices in pounds or naira.',
  alternates: { canonical: '/plans' },
  // Hidden from search engines until the prices are final.
  ...(plansPublic ? {} : { robots: { index: false, follow: false } }),
};

export default function PlansPage() {
  return (
    <>
      <PageHero crumbs={[{ label: 'Plans' }]} label="Plans" title="Pick your plan." lede="Pay monthly, save by paying for longer, or pay only when you need work done." />
      <section className="container section-pad no-top">
        <PlanPicker />
      </section>
    </>
  );
}
