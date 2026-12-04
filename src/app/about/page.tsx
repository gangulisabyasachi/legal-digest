import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import PolicyPageShell from '@/components/layout/PolicyPageShell';

export const metadata: Metadata = {
  title: 'About Us — Juridica Digest | Jayasree Publications',
  description:
    'About Juridica Digest, the scholarly Indian legal research and case law digest platform owned and operated by Jayasree Publications (Proprietor: Prithwish Ganguli).',
};

export default function AboutPage() {
  return (
    <PolicyPageShell
      title="About Us"
      subtitle="Juridica Digest is an authoritative Indian legal research and case law citator owned and published by Jayasree Publications."
    >
      <section className="space-y-2.5">
        <h2 className="text-lg font-bold text-[#00263E] font-legal-serif border-b border-gray-200 pb-2">
          1. Editorial Heritage &amp; Legal Ownership
        </h2>
        <p>
          <strong>Juridica Digest</strong> is an academic and practitioner legal reporter published by{' '}
          <strong>Jayasree Publications</strong>, a registered Sole Proprietorship founded in 1978,
          located at EE 73, SALT LAKE, KOLKATA 700091, and operated by Proprietor <strong>Prithwish Ganguli</strong>.
          Continuing our legacy of scholarly publishing in Bengal and across India, Juridica Digest
          delivers structured headnotes, ratio decidendi extracts, and statutory cross-references for
          the Supreme Court of India and High Courts.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="text-lg font-bold text-[#00263E] font-legal-serif border-b border-gray-200 pb-2">
          2. Core Research Capabilities
        </h2>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>AI-assisted ratio decidendi and editorial headnote synthesis</li>
          <li>Full-text statutory and neutral citation search across courts</li>
          <li>Personal research folders, saved judgment workspaces, and SCC/Bluebook citation export</li>
          <li>Verified judicial PDF access for advocates, researchers, and law schools</li>
        </ul>
      </section>

      <section className="space-y-2.5">
        <h2 className="text-lg font-bold text-[#00263E] font-legal-serif border-b border-gray-200 pb-2">
          3. Subscription Plans &amp; Direct Support
        </h2>
        <p>
          Explore our transparent Indian Rupee plans on{' '}
          <Link href="/pricing" className="text-[#007398] font-semibold hover:underline">
            Subscription Plans (INR ₹)
          </Link>{' '}
          or reach our Kolkata publishing desk on{' '}
          <Link href="/contact" className="text-[#007398] font-semibold hover:underline">
            Contact Us
          </Link>
          .
        </p>
      </section>
    </PolicyPageShell>
  );
}
