'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowDisc } from './Icons';
import { type Currency, planPrices } from '@/lib/plans';

type PlanId = 'monthly' | 'quarterly' | 'yearly' | 'payg';

const fmt = (symbol: string, n: number) => symbol + n.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function PlanPicker() {
  // Pounds by default; visitors in Nigeria switch to naira after load. Either can switch by hand.
  const [cur, setCur] = useState<Currency>('GBP');
  const [picked, setPicked] = useState<PlanId | null>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('cur');
    if (q === 'GBP' || q === 'NGN') return setCur(q);
    if (Intl.DateTimeFormat().resolvedOptions().timeZone === 'Africa/Lagos') setCur('NGN');
  }, []);

  const c = planPrices[cur];
  const term = (months: number, off: number) => {
    const full = c.monthly * months;
    const total = full * (1 - off);
    return { full, total, per: total / months, save: full - total, pct: Math.round(off * 100) };
  };
  const rows: { id: Exclude<PlanId, 'payg'>; name: string; sub: string; p: ReturnType<typeof term> }[] = [
    { id: 'monthly', name: 'Monthly plan', sub: 'Billed every month', p: term(1, 0) },
    { id: 'quarterly', name: 'Quarterly plan', sub: '3 months, paid upfront', p: term(3, c.quarterlyOff) },
    { id: 'yearly', name: 'Yearly plan', sub: '12 months, paid upfront', p: term(12, c.yearlyOff) },
  ];
  const names: Record<PlanId, string> = { monthly: 'Monthly plan', quarterly: 'Quarterly plan', yearly: 'Yearly plan', payg: 'Pay As You Go' };

  const Box = ({ id }: { id: PlanId }) => (
    <td className="pp-pick">
      <span className={`pp-box${picked === id ? ' is-on' : ''}`} aria-hidden />
    </td>
  );

  return (
    <div className="pp">
      <div className="pp-top">
        <span className="pp-eyebrow">Choose your plan</span>
        <div className="pp-currency" role="group" aria-label="Currency">
          <span className="pp-currency-label">Prices in</span>
          <div className="pp-switch">
            {(Object.keys(planPrices) as Currency[]).map((k) => (
              <button key={k} type="button" aria-pressed={cur === k} onClick={() => setCur(k)}>
                {planPrices[k].label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <h2 className="pp-title">
        Pick your <span>plan</span>
      </h2>
      <p className="pp-intro">
        The Monthly, Quarterly and Yearly plans include the same services and the same monthly allowances. The only difference is how you pay: pay for longer and each
        month costs less. Prefer not to commit? Pay As You Go lets you pay only when you need work done.
      </p>

      <table className="pp-table">
        <thead>
          <tr>
            <th aria-label="Select" />
            <th>Plan</th>
            <th>Total</th>
            <th>Per month</th>
            <th>Your saving</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ id, name, sub, p }) => (
            <tr key={id} className={picked === id ? 'is-picked' : undefined} onClick={() => setPicked(id)} tabIndex={0} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setPicked(id))} aria-selected={picked === id}>
              <Box id={id} />
              <td className="pp-cell">
                <div className="pp-name">{name}</div>
                <div className="pp-sub">{sub}</div>
              </td>
              <td data-l="Total">
                {p.save > 0 && <span className="pp-was">{fmt(c.symbol, p.full)}</span>}
                <span className="pp-total">{fmt(c.symbol, p.total)}</span>
              </td>
              <td data-l="Per month" className="pp-per">
                {fmt(c.symbol, p.per)}
              </td>
              <td data-l="Saving">{p.save > 0 ? <span className="pp-save">Save {fmt(c.symbol, p.save)} ({p.pct}%)</span> : <span className="pp-none">None</span>}</td>
            </tr>
          ))}
          <tr className={`pp-payg${picked === 'payg' ? ' is-picked' : ''}`} onClick={() => setPicked('payg')} tabIndex={0} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setPicked('payg'))} aria-selected={picked === 'payg'}>
            <Box id="payg" />
            <td className="pp-cell">
              <div className="pp-name">Pay As You Go</div>
              <div className="pp-sub">
                No retainer, pay per job <span className="pp-tag">New</span>
              </div>
            </td>
            <td data-l="Rate">
              <span className="pp-total">{fmt(c.symbol, c.payg.amount)}</span>
              <span className="pp-unit">{c.payg.unit}</span>
            </td>
            <td data-l="Per month" className="pp-per">
              <span className="pp-none">As needed</span>
            </td>
            <td data-l="Saving">
              <span className="pp-none">Quoted upfront</span>
            </td>
          </tr>
        </tbody>
      </table>

      <div className="pp-note">
        <b>Pay As You Go:</b> every piece of work is quoted and approved by TechBridge before it starts, so you always know the cost upfront. No retainer and no minimum term.
      </div>

      <div className="pp-cta">
        <span>{picked ? `You picked: ${names[picked]}.` : 'Pick a plan above, then get in touch to get started.'}</span>
        <Link href="/contact" className="btn btn-primary">
          Get started <ArrowDisc />
        </Link>
      </div>
    </div>
  );
}
