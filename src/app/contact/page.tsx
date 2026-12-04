'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Building2, Send, CheckCircle2 } from 'lucide-react';
import PolicyPageShell from '@/components/layout/PolicyPageShell';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <PolicyPageShell
      title="Contact Us"
      subtitle="Reach Jayasree Publications for Juridica Digest subscriptions, institutional access, billing assistance, or editorial queries."
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Left: Registered Indian Address & Phone */}
        <div className="md:col-span-5 space-y-5">
          <div className="p-5 rounded-lg bg-[#FAF9F6] border border-gray-200 space-y-4">
            <div className="flex items-start gap-3">
              <Building2 className="w-5 h-5 text-[#007398] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#00263E]">
                  Legal Entity
                </h3>
                <p className="text-xs text-gray-700 mt-1">
                  <strong>Jayasree Publications</strong> (Sole Proprietorship)
                  <br />
                  Proprietor: Prithwish Ganguli
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-gray-200 flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#007398] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#00263E]">
                  Registered Indian Domicile Address
                </h3>
                <p className="text-xs text-gray-700 mt-1 leading-relaxed">
                  EE 73, SALT LAKE, KOLKATA 700091
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-gray-200 flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#007398] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#00263E]">
                  Indian Contact Number
                </h3>
                <p className="text-xs font-mono font-semibold text-[#007398] mt-1">
                  <a href="tel:+918910010980" className="hover:underline">
                    +91 89100 10980
                  </a>{' '}
                  /{' '}
                  <a href="tel:+917449427260" className="hover:underline">
                    +91 74494 27260
                  </a>
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-gray-200 flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#007398] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#00263E]">
                  Official Support Email
                </h3>
                <a
                  href="mailto:jayasreepublication@gmail.com"
                  className="text-xs font-mono font-semibold text-[#007398] hover:underline mt-1 inline-block break-all"
                >
                  jayasreepublication@gmail.com
                </a>
              </div>
            </div>

            <div className="pt-3 border-t border-gray-200 flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#007398] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#00263E]">
                  Support Hours
                </h3>
                <p className="text-xs text-gray-600 mt-1">Mon — Sat: 10:00 AM — 7:30 PM IST</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Direct Inquiry Form */}
        <div className="md:col-span-7">
          {submitted ? (
            <div className="p-8 rounded-lg bg-[#FAF9F6] border border-gray-200 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-green-600 mx-auto" />
              <h3 className="text-base font-bold text-[#00263E]">Inquiry Received</h3>
              <p className="text-xs text-gray-600 max-w-md mx-auto">
                Thank you. Our team at Jayasree Publications will respond to your email within 1
                business day. For urgent queries, call{' '}
                <a href="tel:+918910010980" className="text-[#007398] underline">
                  +91 89100 10980
                </a>{' '}
                /{' '}
                <a href="tel:+917449427260" className="text-[#007398] underline">
                  +91 74494 27260
                </a>
                .
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setMessage('');
                }}
                className="px-4 py-2 bg-[#007398] text-white text-xs font-medium rounded hover:bg-[#005f7d]"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Advocate / Researcher Name"
                    className="w-full px-3 py-2 border border-gray-300 rounded text-xs focus:outline-none focus:border-[#007398]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@chamber.in"
                    className="w-full px-3 py-2 border border-gray-300 rounded text-xs focus:outline-none focus:border-[#007398]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Indian Mobile / Phone
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 89100 10980 / +91 74494 27260"
                  className="w-full px-3 py-2 border border-gray-300 rounded text-xs focus:outline-none focus:border-[#007398]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Message *
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your query regarding subscriptions, institutional licensing, or judgment archives..."
                  className="w-full p-3 border border-gray-300 rounded text-xs focus:outline-none focus:border-[#007398]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-5 bg-[#007398] hover:bg-[#005f7d] text-white text-xs font-semibold rounded transition-colors inline-flex items-center justify-center gap-2"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send Inquiry to Jayasree Publications</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </PolicyPageShell>
  );
}
