import React from 'react';
import Link from 'next/link';
import { Scale, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#FAF9F6] border-t border-[#E2E8F0] text-gray-600 text-xs mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Info & Registered Legal Entity */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <div className="w-7 h-7 rounded bg-[#00263E] flex items-center justify-center text-white">
                <Scale className="w-4 h-4" />
              </div>
              <span className="text-base font-bold text-[#00263E] font-serif tracking-tight">
                JURIDICA DIGEST
              </span>
            </div>
            <p className="text-gray-500 text-xs leading-relaxed">
              An authoritative legal digest designed for judiciary, advocates, scholars, and law schools. Owned and published by{' '}
              <strong className="text-[#00263E]">Jayasree Publications</strong> (Proprietor: Prithwish Ganguli).
            </p>
            <div className="p-3 rounded bg-white border border-gray-200 space-y-1.5 text-[11px] text-gray-600">
              <div className="flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#007398] shrink-0 mt-0.5" />
                <span>EE 73, SALT LAKE, KOLKATA 700091</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#007398] shrink-0" />
                <span>
                  <a href="tel:+918910010980" className="text-[#007398] font-medium hover:underline">
                    +91 89100 10980
                  </a>{' '}
                  /{' '}
                  <a href="tel:+917449427260" className="text-[#007398] font-medium hover:underline">
                    +91 74494 27260
                  </a>
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#007398] shrink-0" />
                <a href="mailto:jayasreepublication@gmail.com" className="hover:text-[#007398] truncate">
                  jayasreepublication@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Legal Research */}
          <div>
            <h4 className="font-semibold text-gray-900 uppercase tracking-wider text-[11px] mb-3">
              Case Law Digest
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/search?q=Supreme Court" className="hover:text-[#007398] transition-colors">
                  Supreme Court of India
                </Link>
              </li>
              <li>
                <Link href="/search?q=High Court of Delhi" className="hover:text-[#007398] transition-colors">
                  Delhi High Court Reports
                </Link>
              </li>
              <li>
                <Link href="/search?q=High Court of Bombay" className="hover:text-[#007398] transition-colors">
                  Bombay High Court Rulings
                </Link>
              </li>
              <li>
                <Link href="/search?q=CONSTITUTIONAL LAW" className="hover:text-[#007398] transition-colors">
                  Constitutional Bench Landmarks
                </Link>
              </li>
              <li>
                <Link href="/search?q=Arbitration" className="hover:text-[#007398] transition-colors">
                  Commercial & Arbitration Digest
                </Link>
              </li>
            </ul>
          </div>

          {/* Research Tools */}
          <div>
            <h4 className="font-semibold text-gray-900 uppercase tracking-wider text-[11px] mb-3">
              Scholarly Tools
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/workspace" className="hover:text-[#007398] transition-colors">
                  My Research Folders & Briefs
                </Link>
              </li>
              <li>
                <Link href="/search" className="hover:text-[#007398] transition-colors">
                  Advanced Statutory Search
                </Link>
              </li>
              <li>
                <Link href="/workspace" className="hover:text-[#007398] transition-colors">
                  Case Annotation Pad
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-[#007398] transition-colors">
                  Institutional / Chamber Access
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal, Policies & Pricing */}
          <div>
            <h4 className="font-semibold text-gray-900 uppercase tracking-wider text-[11px] mb-3">
              Legal &amp; Governance
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="hover:text-[#007398] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#007398] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-[#007398] transition-colors">
                  Plans &amp; Indian Pricing (INR)
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#007398] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-[#007398] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-[#007398] transition-colors">
                  Refund &amp; Cancellation Policy
                </Link>
              </li>
              <li>
                <Link href="/shipping-policy" className="hover:text-[#007398] transition-colors">
                  Delivery &amp; Shipping Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-gray-200 flex flex-col lg:flex-row items-center justify-between gap-4 text-gray-500 text-[11px]">
          <p className="text-center lg:text-left">
            © {new Date().getFullYear()} Juridica Digest · Owned &amp; Operated by{' '}
            <strong className="text-[#00263E]">Jayasree Publications</strong> (Sole Proprietorship · Prop. Prithwish Ganguli). All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            <Link href="/about" className="hover:text-[#007398] transition-colors">
              About Us
            </Link>
            <Link href="/contact" className="hover:text-[#007398] transition-colors">
              Contact Us
            </Link>
            <Link href="/pricing" className="hover:text-[#007398] transition-colors">
              Pricing (INR)
            </Link>
            <Link href="/terms" className="hover:text-[#007398] transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/privacy-policy" className="hover:text-[#007398] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/refund-policy" className="hover:text-[#007398] transition-colors">
              Refund Policy
            </Link>
            <Link href="/shipping-policy" className="hover:text-[#007398] transition-colors">
              Shipping Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
