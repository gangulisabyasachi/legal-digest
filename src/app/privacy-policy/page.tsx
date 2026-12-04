import React from 'react';
import type { Metadata } from 'next';
import PolicyPageShell from '@/components/layout/PolicyPageShell';

export const metadata: Metadata = {
  title: 'Privacy Policy — Juridica Digest | Jayasree Publications',
  description:
    'Privacy Policy for Juridica Digest, operated by Jayasree Publications (Sole Proprietor: Prithwish Ganguli).',
};

export default function PrivacyPolicyPage() {
  return (
    <PolicyPageShell
      title="Privacy Policy"
      subtitle="How Jayasree Publications collects, uses, and protects subscriber information on Juridica Digest."
    >
      <section className="space-y-2.5">
        <h2 className="text-lg font-bold text-[#00263E] font-legal-serif border-b border-gray-200 pb-2">
          1. Information We Collect
        </h2>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong>Account Details:</strong> Name, email address, contact number, and optional
            institution/chamber designation provided at registration.
          </li>
          <li>
            <strong>Research Workspace Data:</strong> Bookmarks, case folders, and personal research
            notes saved within your private account.
          </li>
          <li>
            <strong>Billing Records:</strong> CCAvenue order references and subscription GST records
            (card/UPI credentials are handled directly by CCAvenue, never stored on our servers).
          </li>
        </ul>
      </section>

      <section className="space-y-2.5">
        <h2 className="text-lg font-bold text-[#00263E] font-legal-serif border-b border-gray-200 pb-2">
          2. Data Usage &amp; Non-Disclosure
        </h2>
        <p>
          <strong>Jayasree Publications</strong> uses personal data solely to authenticate your
          research workspace, activate paid subscriptions, and issue invoices/support. We do not
          sell or rent subscriber data or search histories to third parties.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="text-lg font-bold text-[#00263E] font-legal-serif border-b border-gray-200 pb-2">
          3. Grievance Officer
        </h2>
        <p>
          For privacy or account deletion requests, contact Proprietor{' '}
          <strong>Prithwish Ganguli</strong> at{' '}
          <a href="mailto:jayasreepublication@gmail.com" className="text-[#007398] font-semibold hover:underline">
            jayasreepublication@gmail.com
          </a>{' '}
          or{' '}
          <a href="tel:+918910010980" className="text-[#007398] font-semibold hover:underline">
            +91 89100 10980
          </a>{' '}
          /{' '}
          <a href="tel:+917449427260" className="text-[#007398] font-semibold hover:underline">
            +91 74494 27260
          </a>
          .
        </p>
      </section>
    </PolicyPageShell>
  );
}
