import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Check, ShieldCheck } from 'lucide-react';
import PolicyPageShell from '@/components/layout/PolicyPageShell';

export const metadata: Metadata = {
  title: 'Pricing & Subscriptions (INR) — Juridica Digest | Jayasree Publications',
  description:
    'Transparent Indian Rupee (INR ₹) subscription plans for Juridica Digest, owned and operated by Jayasree Publications.',
};

const PLANS = [
  {
    name: 'Open Scholar',
    price: '₹0',
    period: '/ month (INR)',
    description: 'Essential open search across Supreme Court & High Court digest summaries.',
    features: [
      'Full-text judgment keyword search',
      'Basic headnote & statute previews',
      'Up to 10 bookmarked citations',
    ],
    cta: 'Start Free',
    href: '/login?register=true',
    featured: false,
  },
  {
    name: 'Advocate Pro Digest',
    price: '₹999',
    period: '/ month (INR)',
    description: 'Complete research workspace for practicing advocates, clerks, and researchers.',
    features: [
      'Unlimited AI-synthesized headnotes & ratios',
      'Unlimited research folders & annotations',
      'SCC, AIR & Bluebook citation export',
      'Full certified judgment PDF downloads',
      'Priority Kolkata support desk',
    ],
    cta: 'Subscribe Now',
    href: '/contact',
    featured: true,
  },
  {
    name: 'Chamber & Institutional',
    price: '₹3,999',
    period: '/ month (INR)',
    description: 'Multi-user access for law chambers, university libraries, and corporate legal teams.',
    features: [
      'Up to 10 advocate / scholar user seats',
      'Shared chamber folders & brief notes',
      'Bulk statutory & bench digest exports',
      'Official GST tax invoice under Jayasree Publications',
    ],
    cta: 'Request Institutional Access',
    href: '/contact',
    featured: false,
  },
];

export default function PricingPage() {
  return (
    <PolicyPageShell
      title="Products & Indian Pricing (INR)"
      subtitle="Transparent Indian Rupee subscription plans for Juridica Digest, billed by Jayasree Publications."
    >
      <div className="p-4 rounded bg-[#00263E]/5 border border-[#00263E]/15 flex items-start gap-3 text-xs">
        <ShieldCheck className="w-5 h-5 text-[#007398] shrink-0 mt-0.5" />
        <p className="text-gray-700">
          All digital digest subscriptions are priced in <strong>Indian Rupees (INR ₹)</strong>,
          billed by <strong>Jayasree Publications</strong> (Proprietor: Prithwish Ganguli, EE 73, SALT LAKE, KOLKATA 700091), and processed securely via CCAvenue (UPI, Cards, NetBanking).
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PLANS.map((plan) => (
          <div
            key={plan.name}
            className={`rounded-lg p-6 flex flex-col justify-between border ${
              plan.featured
                ? 'border-[#007398] ring-1 ring-[#007398]/30 bg-[#FAF9F6]'
                : 'border-gray-200 bg-white'
            }`}
          >
            <div className="space-y-4">
              <div>
                {plan.featured && (
                  <span className="inline-block px-2 py-0.5 mb-2 rounded bg-[#007398] text-white text-[10px] font-bold uppercase tracking-wider">
                    Most Popular
                  </span>
                )}
                <h2 className="text-lg font-bold text-[#00263E] font-legal-serif">{plan.name}</h2>
                <p className="text-xs text-gray-600 mt-1">{plan.description}</p>
              </div>

              <div className="pt-3 border-t border-gray-200 flex items-baseline gap-1.5">
                <span className="text-3xl font-bold text-[#00263E]">{plan.price}</span>
                <span className="text-xs text-gray-500">{plan.period}</span>
              </div>

              <ul className="space-y-2 text-xs text-gray-700">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#007398] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href={plan.href}
              className={`mt-6 w-full py-2.5 px-4 rounded text-xs font-semibold text-center transition-colors ${
                plan.featured
                  ? 'bg-[#007398] hover:bg-[#005f7d] text-white'
                  : 'bg-[#00263E] hover:bg-[#001B2E] text-white'
              }`}
            >
              {plan.cta}
            </Link>
          </div>
        ))}
      </div>
    </PolicyPageShell>
  );
}
