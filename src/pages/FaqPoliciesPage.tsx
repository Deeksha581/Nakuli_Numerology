import { useState } from 'react';
import { HelpCircle, ShieldCheck } from 'lucide-react';

const FAQS = [
  {
    q: 'How are Mulank (Driver) and Bhagyank (Life Path) calculated?',
    a: 'Mulank is the single-digit sum of your birth day (e.g., 15 -> 1+5 = 6). Bhagyank is the single-digit sum of your full DD-MM-YYYY date of birth.',
  },
  {
    q: 'Do you offer free consultations for people in financial hardship?',
    a: 'Yes. We reserve dedicated weekly compassion slots at ₹0 fee for individuals facing serious personal or financial hardship.',
  },
  {
    q: 'Are palmistry and numerology readings medical or legal advice?',
    a: 'No. All numerology, Lo Shu Grid, and palmistry insights are traditional symbolic guidance for reflection, planning, and personal clarity.',
  },
  {
    q: 'Which payment methods are supported?',
    a: 'Domestic Indian clients can pay via Razorpay or Cashfree (UPI, Cards, NetBanking in INR). International clients can pay via PayPal (USD).',
  },
  {
    q: 'How does Nakuli Academy protect student privacy on Telegram?',
    a: 'Students join private course groups through our official @NakuliAcademyBot invite links without exposing the administrator’s personal mobile number.',
  },
];

export function FaqPoliciesPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 space-y-12">
      <div>
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E6C76B]">
          <HelpCircle className="h-4 w-4" />
          <span>FAQ &amp; Legal Policies</span>
        </div>
        <h1 className="font-display mt-2 text-4xl font-bold text-white sm:text-5xl">
          Frequently Asked Questions &amp; Policies
        </h1>
      </div>

      {/* FAQ Accordion */}
      <div className="space-y-3">
        {FAQS.map((item, idx) => (
          <div key={item.q} className="glass-panel rounded-2xl p-5">
            <button
              type="button"
              onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              className="flex w-full items-center justify-between text-left text-sm font-bold text-[#F3E5AB]"
            >
              <span>{item.q}</span>
              <span>{openIdx === idx ? '−' : '+'}</span>
            </button>
            {openIdx === idx && (
              <p className="mt-3 text-xs leading-relaxed text-slate-300">{item.a}</p>
            )}
          </div>
        ))}
      </div>

      {/* Policies */}
      <div className="grid gap-6 md:grid-cols-3">
        <div id="privacy" className="rounded-3xl border border-white/10 bg-white p-6 text-slate-900">
          <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#8F6B12]">
            <ShieldCheck className="h-4 w-4" />
            <span>Privacy Policy</span>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-slate-600">
            Birth dates, names, contact numbers, and optional palm photos are collected strictly with
            consent for delivering your requested consultation or PDF report. Device passkeys use
            WebAuthn locally without transmitting raw biometric images.
          </p>
        </div>

        <div id="terms" className="rounded-3xl border border-white/10 bg-white p-6 text-slate-900">
          <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#8F6B12]">
            <ShieldCheck className="h-4 w-4" />
            <span>Terms &amp; Conditions</span>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-slate-600">
            Consultations and academy courses at Nagaika, Nakuli Numerology provide traditional
            educational and symbolic guidance. They do not substitute medical, legal, or regulated
            financial investment advice.
          </p>
        </div>

        <div id="refund" className="rounded-3xl border border-white/10 bg-white p-6 text-slate-900">
          <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#8F6B12]">
            <ShieldCheck className="h-4 w-4" />
            <span>Refund &amp; Rescheduling</span>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-slate-600">
            Consultations may be rescheduled free of charge up to 12 hours before the booked slot.
            Duplicate or failed gateway charges are refunded within 5–7 business days to the
            original payment method.
          </p>
        </div>
      </div>
    </div>
  );
}
