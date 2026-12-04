import React from 'react';
import type { Metadata } from 'next';
import PolicyPageShell from '@/components/layout/PolicyPageShell';

export const metadata: Metadata = {
  title: 'Delivery & Shipping Policy — Juridica Digest | Jayasree Publications',
  description:
    'Digital subscription activation and delivery policy for Juridica Digest under Jayasree Publications.',
};

export default function ShippingPolicyPage() {
  return (
    <PolicyPageShell
      title="Delivery & Shipping Policy"
      subtitle="Digital subscription delivery and physical companion dispatch standards for Juridica Digest."
    >
      <section className="space-y-2.5">
        <h2 className="text-lg font-bold text-[#00263E] font-legal-serif border-b border-gray-200 pb-2">
          1. Digital Subscription Activation (Zero Shipping Fee)
        </h2>
        <p>
          <strong>Juridica Digest</strong> subscriptions and PDF digest exports provided by{' '}
          <strong>Jayasree Publications</strong> are delivered digitally online with{' '}
          <strong>zero shipping or delivery fees</strong>.
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong>Activation Speed:</strong> Subscriber permissions unlock{' '}
            <strong>immediately upon CCAvenue payment confirmation</strong> (or within 2 business
            hours for multi-seat institutional provisioning).
          </li>
          <li>
            <strong>Confirmation:</strong> Receipt and activation confirmation are sent directly to
            your registered email address.
          </li>
        </ul>
      </section>

      <section className="space-y-2.5">
        <h2 className="text-lg font-bold text-[#00263E] font-legal-serif border-b border-gray-200 pb-2">
          2. Printed Digest Volumes (If Ordered Separately)
        </h2>
        <p>
          Any physical printed digest volumes ordered through Jayasree Publications are dispatched
          complimentary across India within <strong>24 to 48 business hours</strong> from EE 73,
          SALT LAKE, KOLKATA 700091, with typical courier transit of 3 to 6 business days.
        </p>
      </section>
    </PolicyPageShell>
  );
}
