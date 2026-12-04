import React from 'react';
import type { Metadata } from 'next';
import PolicyPageShell from '@/components/layout/PolicyPageShell';

export const metadata: Metadata = {
  title: 'Terms & Conditions — Juridica Digest | Jayasree Publications',
  description:
    'Terms and Conditions governing use of Juridica Digest, owned and operated by Jayasree Publications (Sole Proprietor: Prithwish Ganguli).',
};

export default function TermsPage() {
  return (
    <PolicyPageShell
      title="Terms & Conditions"
      subtitle="Contractual terms governing access to Juridica Digest subscriptions, case law tools, and digital publications."
    >
      <section className="space-y-2.5">
        <h2 className="text-lg font-bold text-[#00263E] font-legal-serif border-b border-gray-200 pb-2">
          1. Legal Entity &amp; Acceptance
        </h2>
        <p>
          These Terms &amp; Conditions govern your use of <strong>Juridica Digest</strong>, owned
          and operated by <strong>Jayasree Publications</strong>, a registered Sole Proprietorship
          under <strong>Prithwish Ganguli</strong>, located at{' '}
          <strong>EE 73, SALT LAKE, KOLKATA 700091</strong>. By registering or
          subscribing, you agree to these Terms.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="text-lg font-bold text-[#00263E] font-legal-serif border-b border-gray-200 pb-2">
          2. Scholarly &amp; Research Disclaimer
        </h2>
        <p>
          Headnotes, ratio extracts, and case citations on Juridica Digest are curated for legal
          research and academic reference. Subscribers should verify official certified copies of
          court judgments before relying on them in judicial filings.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="text-lg font-bold text-[#00263E] font-legal-serif border-b border-gray-200 pb-2">
          3. Pricing &amp; Payments (INR)
        </h2>
        <p>
          All paid plans are quoted and settled in <strong>Indian Rupees (INR ₹)</strong> via
          authorized payment gateways (CCAvenue). Account credentials may not be resold or shared
          outside the permitted user seat count.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="text-lg font-bold text-[#00263E] font-legal-serif border-b border-gray-200 pb-2">
          4. Intellectual Property
        </h2>
        <p>
          Headnote syntheses, editorial classifications, digest commentary, and software architecture
          remain the intellectual property of <strong>Jayasree Publications</strong> under the Indian
          Copyright Act, 1957. Public court texts remain subject to applicable judicial rules.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="text-lg font-bold text-[#00263E] font-legal-serif border-b border-gray-200 pb-2">
          5. Governing Law &amp; Jurisdiction
        </h2>
        <p>
          These Terms are governed by the laws of India, with exclusive jurisdiction vested in the
          competent courts at <strong>Kolkata, West Bengal</strong>.
        </p>
      </section>
    </PolicyPageShell>
  );
}
