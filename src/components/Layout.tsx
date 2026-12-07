import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Globe, Menu, Phone, ShieldCheck, X } from 'lucide-react';
import { SocialLinks, WhatsAppDeskWidget } from './SocialLinks';
import { BootChatWidget } from './BootChatWidget';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/calculators', label: 'Calculators' },
  { to: '/palmistry', label: 'Palmistry' },
  { to: '/academy', label: 'Academy' },
  { to: '/blog', label: 'Life Path 1–9' },
  { to: '/portal', label: 'Client Portal' },
  { to: '/contact', label: 'Contact' },
];

export function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lang, setLang] = useState<'EN' | 'KN' | 'HI'>('EN');

  return (
    <div className="flex min-h-screen flex-col text-slate-100">
      {/* Top Credibility Strip */}
      <div className="no-print border-b border-[#C59B27]/25 bg-[#060911]/90 px-4 py-2 text-xs text-slate-300 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-semibold tracking-wide text-[#E6C76B]">numerologybangalore.in</span>
            <span className="hidden sm:inline text-slate-600">|</span>
            <span className="hidden sm:inline text-slate-300">
              {lang === 'KN'
                ? 'ನಾಗೈಕ, ನಕುಲಿ ಸಂಖ್ಯಾಶಾಸ್ತ್ರ ಸಲಹಾ ಕೇಂದ್ರ (B2C & B2B)'
                : lang === 'HI'
                  ? 'नागैका, नकुली अंकज्योतिष परामर्श केंद्र (B2C & B2B)'
                  : 'Vedic & Chaldean Numerology Consultancy (B2C & B2B)'}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-slate-900/80 px-2 py-0.5 text-[11px]">
              <Globe className="h-3 w-3 text-[#E6C76B]" />
              {(['EN', 'KN', 'HI'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`rounded px-1.5 py-0.5 font-semibold transition ${
                    lang === code ? 'bg-[#C59B27] text-slate-950' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {code === 'EN' ? 'EN' : code === 'KN' ? 'ಕನ್ನಡ' : 'हिन्दी'}
                </button>
              ))}
            </div>
            <a
              href="tel:+918660085389"
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-[#E6C76B] transition"
            >
              <Phone className="h-3.5 w-3.5 text-[#E6C76B]" />
              <span>+91 86600 85389</span>
            </a>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 text-slate-400 hover:text-[#E6C76B] transition"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-[#C59B27]" />
              <span>Admin</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="no-print sticky top-0 z-30 border-b border-[#C59B27]/20 bg-[#0B0F19]/90 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute -inset-1 rounded-full bg-[#C59B27]/30 blur-xs transition group-hover:bg-[#C59B27]/60"></div>
              <img
                src="/logo-mark.svg"
                alt="Nagaika, Nakuli Numerology Logo"
                className="relative h-11 w-11 shrink-0 rounded-full shadow-md"
              />
            </div>
            <div>
              <div className="font-display text-lg font-bold leading-tight tracking-tight text-white sm:text-xl group-hover:text-[#F3E5AB] transition">
                Nagaika, Nakuli Numerology
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#E6C76B]">
                Numerology Consultancy
              </div>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-xl px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                    isActive
                      ? 'border border-[#C59B27] bg-[#C59B27]/15 text-[#F3E5AB]'
                      : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <SocialLinks variant="header" />
            <Link
              to="/enquiry"
              className="rounded-xl border border-[#C59B27] bg-gradient-to-r from-[#C59B27] to-[#E6C76B] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-950 shadow-md transition hover:scale-105 hover:brightness-110"
            >
              Book Consultation
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="rounded-lg border border-slate-700 bg-slate-900 p-2 text-slate-300 xl:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#C59B27]/20 bg-[#0B0F19] px-4 py-4 xl:hidden">
            <nav className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2.5 text-sm font-medium ${
                      isActive ? 'bg-[#C59B27]/20 text-[#E6C76B]' : 'text-slate-300 hover:bg-slate-800'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/enquiry"
                onClick={() => setMobileOpen(false)}
                className="mt-2 rounded-xl bg-[#C59B27] px-4 py-2.5 text-center text-sm font-bold text-slate-950"
              >
                Book Consultation &amp; Enquiry
              </Link>
              <div className="mt-3 flex items-center justify-between border-t border-slate-800 pt-3">
                <span className="text-xs font-medium text-slate-400">Official Channels:</span>
                <SocialLinks variant="header" />
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Floating Social Sidebar (strictly Instagram, LinkedIn, YouTube) */}
      <SocialLinks variant="sidebar" />

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* WhatsApp Interactive Desk (Bottom Left) */}
      <WhatsAppDeskWidget />

      {/* BOOT Chat Automated Decision-Tree Chatbot (Bottom Right) */}
      <BootChatWidget />

      {/* Footer */}
      <footer className="no-print border-t border-slate-800 bg-[#0F172A] text-slate-300">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <img src="/logo-mark.svg" alt="Nagaika, Nakuli Numerology" className="h-11 w-11" />
              <div>
                <h2 className="font-display text-lg font-bold text-white">
                  Nagaika, Nakuli Numerology
                </h2>
                <p className="text-[11px] uppercase tracking-widest text-[#E6C76B]">
                  numerologybangalore.in
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Your Trusted Financial &amp; Life Guidance Partner. Date of Birth Analysis, Personal
              Numerology Consultation, Career, Educational, and Corporate advisory.
            </p>
            <div className="mt-5">
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Connect With Us
              </p>
              <SocialLinks variant="footer" />
            </div>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold text-white">Core Verticals</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-400">
              <li>
                <Link to="/services" className="hover:text-[#E6C76B]">
                  Personal Numerology &amp; DOB Analysis
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#E6C76B]">
                  Corporate &amp; Financial Consultation
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#E6C76B]">
                  Marriage &amp; Kundli Matching
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#E6C76B]">
                  Career, Job &amp; Naming Guidance
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#E6C76B]">
                  Free Consultation for People in Need
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold text-white">Explore Platform</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-400">
              <li>
                <Link to="/about" className="hover:text-[#E6C76B]">
                  About Us &amp; Domain Strategy
                </Link>
              </li>
              <li>
                <Link to="/why-choose-us" className="hover:text-[#E6C76B]">
                  Why Choose Us
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-[#E6C76B]">
                  Life Path Numbers 1 – 9 Blog
                </Link>
              </li>
              <li>
                <Link to="/academy" className="hover:text-[#E6C76B]">
                  Nakuli Academy &amp; Certificates
                </Link>
              </li>
              <li>
                <Link to="/palmistry" className="hover:text-[#E6C76B]">
                  Palmistry &amp; Hand Analysis
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[#E6C76B]">
                  FAQ, Privacy, Terms &amp; Refunds
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold text-white">Bengaluru Office</h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Level 3, Vishwakarma Prestige, 100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038
            </p>
            <p className="mt-2 text-sm text-slate-300">Email: contact@numerologybangalore.in</p>
            <p className="mt-1 text-sm text-slate-300">Phone: +91 86600 85389</p>
            <p className="mt-3 text-xs text-slate-500">
              Payments: Razorpay &amp; Cashfree (India INR) • PayPal (International USD)
            </p>
          </div>
        </div>
        <div className="border-t border-slate-800/80 px-4 py-4 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Nagaika, Nakuli Numerology (numerologybangalore.in). All
          rights reserved.
        </div>
      </footer>
    </div>
  );
}
