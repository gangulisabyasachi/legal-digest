import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck } from 'lucide-react';

export default function PolicyPageShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-[#FDFCFB] min-h-screen pb-16">
      <section className="bg-[#00263E] text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-[#001B2E]">
        <div className="max-w-4xl mx-auto space-y-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#00A3D9] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Juridica Digest</span>
          </Link>

          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-gray-300 pt-1">
            <ShieldCheck className="w-4 h-4 text-[#00A3D9]" />
            <span>Jayasree Publications · Legal Entity &amp; Governance</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold font-legal-serif text-white tracking-tight">
            {title}
          </h1>
          <p className="text-sm text-gray-300 font-light max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        <div className="bg-white rounded-lg sciencedirect-border sciencedirect-box-shadow p-6 sm:p-10 space-y-8 text-sm text-gray-700 leading-relaxed">
          {children}

          <div className="pt-6 border-t border-gray-200">
            <div className="p-4 sm:p-5 rounded bg-[#FAF9F6] border border-gray-200 text-xs space-y-1.5 text-gray-700">
              <p>
                <strong className="text-[#00263E]">Legal Entity:</strong> Jayasree Publications (Registered Sole Proprietorship)
              </p>
              <p>
                <strong className="text-[#00263E]">Proprietor:</strong> Prithwish Ganguli
              </p>
              <p>
                <strong className="text-[#00263E]">Platform:</strong> Juridica Digest — Scholarly Legal Reporter &amp; Case Citator
              </p>
              <p>
                <strong className="text-[#00263E]">Registered Indian Domicile Address:</strong> EE 73, SALT LAKE, KOLKATA 700091
              </p>
              <p>
                <strong className="text-[#00263E]">Indian Contact Number:</strong>{' '}
                <a href="tel:+918910010980" className="text-[#007398] font-medium hover:underline">
                  +91 89100 10980
                </a>{' '}
                /{' '}
                <a href="tel:+917449427260" className="text-[#007398] font-medium hover:underline">
                  +91 74494 27260
                </a>{' '}
                · <strong className="text-[#00263E]">Email:</strong>{' '}
                <a href="mailto:jayasreepublication@gmail.com" className="text-[#007398] font-medium hover:underline">
                  jayasreepublication@gmail.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
