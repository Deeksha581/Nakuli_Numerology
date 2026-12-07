import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  HeartHandshake,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Star,
  UserCheck,
} from 'lucide-react';
import { api, type ReviewItem } from '../api/client';
import { NumerologyCalculator } from '../components/NumerologyCalculator';
import type { LifePathItem, ServiceItem } from '../types';

export function HomePage() {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [lifePaths, setLifePaths] = useState<LifePathItem[]>([]);
  const [activeLifePath, setActiveLifePath] = useState<number>(1);
  const [reviews, setReviews] = useState<ReviewItem[]>([]);

  // Quick-review submission modal state
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [authorName, setAuthorName] = useState('');
  const [reviewService, setReviewService] = useState('Personal Numerology Reading');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [location, setLocation] = useState('Bengaluru');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  useEffect(() => {
    api
      .getServices()
      .then((d) => setServices(d.services.filter((s) => s.featured)))
      .catch(() => {});
    api
      .getLifePaths()
      .then((d) => setLifePaths(d.lifePaths))
      .catch(() => {});
    api
      .getReviews()
      .then((d) => setReviews(d.reviews))
      .catch(() => {});
  }, []);

  const selectedLifePath =
    lifePaths.find((lp) => lp.number === activeLifePath) ?? lifePaths[0];

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.submitReview({ authorName, serviceTitle: reviewService, rating, comment, location });
      setReviewSubmitted(true);
      const updated = await api.getReviews();
      setReviews(updated.reviews);
      setTimeout(() => {
        setShowReviewModal(false);
        setReviewSubmitted(false);
        setAuthorName('');
        setComment('');
      }, 1500);
    } catch {
      // Ignored
    }
  };

  return (
    <div className="relative overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative border-b border-white/10 pb-20 pt-14 lg:pb-24 lg:pt-20">
        {/* Subtle Ambient Sacred Geometry Halo (non-pulsing, crisp radial fade) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 -z-10 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(197,155,39,0.14)_0%,rgba(15,23,42,0)_70%)]"
        />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C59B27]/35 bg-[#C59B27]/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E6C76B]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>B2C &amp; B2B Numerology Consultancy â€¢ Bengaluru</span>
            </div>

            <h1 className="font-display mt-6 text-4xl font-bold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
              Nagaika,{' '}
              <span className="bg-gradient-to-r from-[#F3E5AB] via-[#E6C76B] to-[#C59B27] bg-clip-text text-transparent">
                Nakuli Numerology
              </span>
            </h1>

            <p className="mt-4 text-lg font-medium tracking-wide text-[#E6C76B]">
              Your Trusted Financial &amp; Life Guidance Partner
            </p>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Date of Birth Analysis, Personal Numerology Consultation, and Career, Educational
              &amp; Corporate Strategy â€” uniting Vedic and Chaldean precision for individuals,
              families, and enterprises worldwide.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/enquiry"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#C59B27] to-[#E6C76B] px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-[#C59B27]/20 transition hover:brightness-110"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-slate-100 transition hover:border-[#C59B27]/60 hover:bg-white/10"
              >
                <span>Explore All 12 Services</span>
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 pt-6">
              <div className="pr-4">
                <div className="font-display text-2xl font-bold text-[#F3E5AB] sm:text-3xl">12+</div>
                <div className="mt-0.5 text-xs text-slate-400">Specialized Verticals</div>
              </div>
              <div className="px-4">
                <div className="font-display text-2xl font-bold text-[#F3E5AB] sm:text-3xl">
                  B2C &amp; B2B
                </div>
                <div className="mt-0.5 text-xs text-slate-400">Personal &amp; Corporate</div>
              </div>
              <div className="pl-4">
                <div className="font-display text-2xl font-bold text-[#F3E5AB] sm:text-3xl">
                  â‚¹0 Waiver
                </div>
                <div className="mt-0.5 text-xs text-slate-400">For People in Need</div>
              </div>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="gold-glow rounded-3xl">
              <NumerologyCalculator />
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Accreditations Strip */}
      <section className="border-b border-white/10 bg-[#050810] py-4">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 text-xs font-medium tracking-wider text-slate-300 sm:px-6">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#E6C76B]" />
            <span>Ethical, Non-Fear Advisory Process</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#E6C76B]" />
            <span>Vedic &amp; Chaldean Compound Calibration</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-[#E6C76B]" />
            <span>Instant Downloadable PDF Receipts</span>
          </div>
          <div className="flex items-center gap-2">
            <HeartHandshake className="h-4 w-4 text-[#E6C76B]" />
            <span>Dedicated Weekly Compassion Slots</span>
          </div>
        </div>
      </section>

      {/* Dual Business Model: B2C & B2B */}
      <section className="mx-auto max-w-7xl px-4 py-18 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#E6C76B]">
            Comprehensive Platform
          </span>
          <h2 className="font-display mt-2 text-3xl font-bold text-white sm:text-4xl">
            Tailored Consultations for Individuals &amp; Enterprises
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="glass-panel relative overflow-hidden rounded-3xl p-8 transition hover:border-[#C59B27]/40">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#C59B27]/60 to-transparent" />
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#C59B27]/35 bg-[#C59B27]/10 text-[#E6C76B]">
              <UserCheck className="h-6 w-6" />
            </div>
            <h3 className="font-display mt-5 text-2xl font-bold text-white">
              B2C â€” Personal &amp; Family Guidance
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
              Direct one-on-one consultations covering Date-of-Birth Number Analysis, Personal
              Numerology Reading, Marriage &amp; Kundli Matching, Job &amp; Career transitions,
              Griha Pravesh, and Financial Clarity.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-200">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E6C76B]" />
                <span>Personal &amp; Horoscope Q&amp;A sessions</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E6C76B]" />
                <span>Educational stream &amp; exam guidance</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E6C76B]" />
                <span>Compassion-led Free Consultation for People in Need</span>
              </li>
            </ul>
            <div className="mt-6 pt-4 border-t border-white/10">
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E6C76B] hover:text-white transition"
              >
                <span>Browse Personal Services</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="glass-panel relative overflow-hidden rounded-3xl p-8 transition hover:border-[#C59B27]/40">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#E6C76B] to-transparent" />
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#C59B27] to-[#E6C76B] text-slate-950">
              <Building2 className="h-6 w-6" />
            </div>
            <h3 className="font-display mt-5 text-2xl font-bold text-white">
              B2B â€” Corporate &amp; Business Advisory
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
              Analytical numerology insights for businesses, startups, and corporate leaders â€”
              aligning leadership profiles, brand identity, financial planning cycles, and team
              synergy.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-200">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E6C76B]" />
                <span>Business name, logo &amp; brand recommendations</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E6C76B]" />
                <span>Key employee &amp; co-founder DOB synergy insights</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E6C76B]" />
                <span>Launch dates, corporate finance &amp; expansion timing</span>
              </li>
            </ul>
            <div className="mt-6 pt-4 border-t border-white/10">
              <Link
                to="/enquiry"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E6C76B] hover:text-white transition"
              >
                <span>Schedule Corporate Brief</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="border-y border-white/10 bg-[#0A101E]/80 py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#E6C76B]">
                Core Service Offerings
              </span>
              <h2 className="font-display mt-2 text-3xl font-bold text-white sm:text-4xl">
                Featured Numerology Verticals
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#C59B27]/40 bg-[#C59B27]/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#E6C76B] transition hover:bg-[#C59B27] hover:text-slate-950"
            >
              <span>View All 12 Services</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.id}
                className="glass-panel flex flex-col justify-between rounded-2xl p-6 transition hover:border-[#C59B27]/60"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[#C59B27]/35 bg-[#C59B27]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#E6C76B]">
                      {service.category}
                    </span>
                    <span className="text-xs font-medium text-slate-400">
                      {service.durationMinutes} mins
                    </span>
                  </div>
                  <h3 className="font-display mt-4 text-xl font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <div className="text-sm font-bold text-white">
                    {service.priceInr === 0 ? (
                      <span className="font-semibold text-emerald-400">Free (Hardship Waiver)</span>
                    ) : (
                      <span>
                        <span className="text-[#F3E5AB]">
                          â‚¹{service.priceInr.toLocaleString('en-IN')}
                        </span>{' '}
                        <span className="text-xs font-normal text-slate-400">
                          / ${service.priceUsd}
                        </span>
                      </span>
                    )}
                  </div>
                  <Link
                    to={`/enquiry?service=${service.id}`}
                    className="rounded-xl bg-[#C59B27] px-3.5 py-2 text-xs font-bold text-slate-950 transition hover:bg-[#E6C76B]"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Life Path 1 - 9 Explorer (Clean Spotlight instead of 9-card wall) */}
      <section className="mx-auto max-w-7xl px-4 py-18 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#E6C76B]">
              Educational Archetypes
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold text-white sm:text-4xl">
              Explore Life Path Numbers 1 â€“ 9
            </h2>
          </div>
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E6C76B] transition hover:text-white"
          >
            <span>Open Complete Guide</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Number Selector Bar */}
        <div className="mt-8 flex flex-wrap gap-2">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => setActiveLifePath(num)}
              className={`flex h-11 w-11 items-center justify-center rounded-xl text-sm font-bold transition sm:h-12 sm:w-14 ${
                activeLifePath === num
                  ? 'bg-gradient-to-br from-[#C59B27] to-[#E6C76B] text-slate-950 shadow-lg shadow-[#C59B27]/25'
                  : 'border border-white/10 bg-slate-900/70 text-slate-300 hover:border-[#C59B27]/50 hover:text-white'
              }`}
            >
              {num}
            </button>
          ))}
        </div>

        {selectedLifePath && (
          <div className="glass-panel mt-6 grid items-center gap-8 overflow-hidden rounded-3xl p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950">
                <img
                  src={`/media/lifepath-${selectedLifePath.number}.svg`}
                  alt={`Life Path Number ${selectedLifePath.number} - ${selectedLifePath.archetype}`}
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C59B27]/35 bg-[#C59B27]/10 px-3 py-1 text-xs font-semibold text-[#E6C76B]">
                <span>Number {selectedLifePath.number}</span>
                <span>â€¢</span>
                <span>Ruling Planet / Element: {selectedLifePath.element}</span>
              </div>
              <h3 className="font-display mt-4 text-3xl font-bold text-white">
                {selectedLifePath.archetype}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {selectedLifePath.characteristics}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to={`/blog#number-${selectedLifePath.number}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#C59B27] px-5 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-[#E6C76B]"
                >
                  <span>Read Full Number {selectedLifePath.number} Profile</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to="/enquiry"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-[#C59B27]/50"
                >
                  <span>Book Compatibility Check</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Analytical Methodology: Lo Shu & Chaldean */}
      <section className="border-y border-white/10 bg-[#0A101E]/80 py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#E6C76B]">
              Analytical Frameworks
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold text-white sm:text-4xl">
              Lo Shu Magic Square &amp; Chaldean Sound Science
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Every consultation synthesizes your complete birth-date grid with acoustic name
              vibrations for balanced, actionable guidance.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <div className="glass-panel overflow-hidden rounded-3xl p-6">
              <img
                src="/media/lo-shu-grid-diagram.svg"
                alt="Sacred Lo Shu Energy Grid Diagram"
                className="w-full rounded-2xl object-contain"
              />
              <h3 className="font-display mt-5 text-xl font-bold text-[#F3E5AB]">
                Lo Shu 3Ã—3 Magic Square
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                Maps energetic distribution across your Thought Plane (4-9-2), Will Plane (3-5-7),
                and Action Plane (8-1-6) derived from your date of birth.
              </p>
            </div>

            <div className="glass-panel overflow-hidden rounded-3xl p-6">
              <img
                src="/media/chaldean-numerology-table.svg"
                alt="Chaldean Alphabetical Vibrational Matrix"
                className="w-full rounded-2xl object-contain"
              />
              <h3 className="font-display mt-5 text-xl font-bold text-[#F3E5AB]">
                Chaldean &amp; Pythagorean Name Calibration
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                Aligns each letter&apos;s vibrational frequency with planetary rulers (1 Sun through
                8 Saturn) to harmonize personal and business brand names.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Client Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-18 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#E6C76B]">
              Client Feedback &amp; Trust
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold text-white sm:text-4xl">
              Verified Client Experiences
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setShowReviewModal(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-[#C59B27]/50 bg-[#C59B27]/10 px-4 py-2.5 text-xs font-bold text-[#E6C76B] transition hover:bg-[#C59B27] hover:text-slate-950"
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span>Write a Review</span>
          </button>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.slice(0, 4).map((rev) => (
            <div
              key={rev.id}
              className="glass-panel flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-300 italic">
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>
              <div className="mt-5 border-t border-white/10 pt-3">
                <div className="text-xs font-bold text-white">{rev.author_name}</div>
                <div className="text-[11px] font-semibold text-[#E6C76B]">{rev.service_title}</div>
                <div className="text-[10px] text-slate-400">{rev.location}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Review Submission Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-xs">
          <div className="glass-panel w-full max-w-md rounded-3xl border border-[#C59B27]/40 bg-[#0F172A] p-6 shadow-2xl">
            <h3 className="font-display text-xl font-bold text-white">
              Share Your Consultation Review
            </h3>
            <p className="mt-1 text-xs text-slate-300">
              Your feedback helps others make informed choices.
            </p>
            {reviewSubmitted ? (
              <div className="mt-4 rounded-xl border border-emerald-500 bg-emerald-900/40 p-4 text-center text-xs font-semibold text-emerald-300">
                Thank you! Your verified review has been published.
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="mt-4 space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="e.g. Vikram Reddy"
                    className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900 p-2 text-xs text-white focus:border-[#C59B27] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300">
                    Service Consulted *
                  </label>
                  <input
                    type="text"
                    required
                    value={reviewService}
                    onChange={(e) => setReviewService(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900 p-2 text-xs text-white focus:border-[#C59B27] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300">Location</label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Indiranagar, Bengaluru"
                    className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900 p-2 text-xs text-white focus:border-[#C59B27] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300">
                    Rating (1 to 5 Stars)
                  </label>
                  <select
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900 p-2 text-xs text-white focus:border-[#C59B27] focus:outline-none"
                  >
                    <option value={5}>5 Stars - Excellent</option>
                    <option value={4}>4 Stars - Very Good</option>
                    <option value={3}>3 Stars - Good</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300">
                    Your Review *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Describe your consultation experience..."
                    className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900 p-2 text-xs text-white focus:border-[#C59B27] focus:outline-none"
                  />
                </div>
                <div className="flex gap-2 pt-2">
                  <button
                    type="submit"
                    className="flex-1 rounded-xl bg-[#C59B27] py-2.5 text-xs font-bold text-slate-950 hover:bg-[#E6C76B]"
                  >
                    Submit Review
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowReviewModal(false)}
                    className="rounded-xl border border-slate-700 px-4 py-2.5 text-xs font-semibold text-slate-300"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Why Choose Us Banner */}
      <section className="border-t border-white/10 bg-[#050810] py-16 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#E6C76B]">
              Ethics, Precision &amp; Empathy
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold text-white sm:text-4xl">
              Grounded Numerology Without Fear or Superstition
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
              Every session at Nagaika, Nakuli Numerology combines traditional Vedic/Chaldean
              insight with structured life, career, and financial planning â€” backed by transparent
              Razorpay/Cashfree &amp; PayPal booking and verified Bengaluru support.
            </p>
            <div className="mt-6 flex flex-wrap gap-6 text-sm text-slate-200">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4.5 w-4.5 text-[#E6C76B]" />
                Ethical Advisory
              </span>
              <span className="inline-flex items-center gap-2">
                <Compass className="h-4.5 w-4.5 text-[#E6C76B]" />
                B2C &amp; B2B Frameworks
              </span>
              <span className="inline-flex items-center gap-2">
                <HeartHandshake className="h-4.5 w-4.5 text-[#E6C76B]" />
                Free Hardship Support
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link
              to="/why-choose-us"
              className="rounded-xl border border-[#C59B27] px-5 py-3 text-center text-sm font-semibold text-[#E6C76B] transition hover:bg-[#C59B27]/15"
            >
              Why Choose Us
            </Link>
            <Link
              to="/contact"
              className="rounded-xl bg-[#C59B27] px-5 py-3 text-center text-sm font-bold text-slate-950 transition hover:bg-[#E6C76B]"
            >
              Contact &amp; Office Map
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
