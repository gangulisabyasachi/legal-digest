import React from 'react';
import type { Metadata } from 'next';
import PolicyPageShell from '@/components/layout/PolicyPageShell';

export const metadata: Metadata = {
  title: 'Refund & Cancellation Policy — Juridica Digest | Jayasree Publications',
  description:
    'Refund and Cancellation Policy for Juridica Digest subscriptions under Jayasree Publications.',
};

export default function RefundPolicyPage() {
  return (
    <PolicyPageShell
      title="Refund & Cancellation Policy"
      subtitle="Clear cancellation and refund timelines for Juridica Digest subscriptions operated by Jayasree Publications."
    >
      <section className="space-y-2.5">
        <h2 className="text-lg font-bold text-[#00263E] font-legal-serif border-b border-gray-200 pb-2">
          1. Subscription Cancellation
        </h2>
        <p>
          Subscribers may cancel upcoming billing renewals anytime before the renewal date by
          emailing{' '}
          <a href="mailto:jayasreepublication@gmail.com" className="text-[#007398] font-semibold hover:underline">
            jayasreepublication@gmail.com
          </a>{' '}
          or calling{' '}
          <a href="tel:+918910010980" className="text-[#007398] font-semibold hover:underline">
            +91 89100 10980
          </a>{' '}
          /{' '}
          <a href="tel:+917449427260" className="text-[#007398] font-semibold hover:underline">
            +91 74494 27260
          </a>
          . Active access continues until the end of the already paid period.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="text-lg font-bold text-[#00263E] font-legal-serif border-b border-gray-200 pb-2">
          2. 7-Day Refund Eligibility &amp; Duplicate Charges
        </h2>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong>Initial Subscription Issues:</strong> If technical unavailability prevents access
            and is reported within <strong>7 days</strong> of purchase, a full 100% refund is
            issued.
          </li>
          <li>
            <strong>Duplicate / Failed Transactions:</strong> Any duplicate or debited-but-failed
            CCAvenue transaction is refunded in full upon verification.
          </li>
        </ul>
      </section>

      <section className="space-y-2.5">
        <h2 className="text-lg font-bold text-[#00263E] font-legal-serif border-b border-gray-200 pb-2">
          3. Refund Turnaround (CCAvenue)
        </h2>
        <p>
          Approved refunds are processed via CCAvenue to the original payment method (UPI, Credit
          Card, Debit Card, or NetBanking) within <strong>3 to 5 banking business days</strong>.
        </p>
      </section>
    </PolicyPageShell>
  );
}
