import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calculator, Sparkles } from 'lucide-react';
import { api } from '../api/client';
import type { NumerologyResult } from '../types';

export function NumerologyCalculator() {
  const [fullName, setFullName] = useState('');
  const [dob, setDob] = useState('1995-08-15');
  const [focusArea, setFocusArea] = useState('career');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<NumerologyResult | null>(null);

  const handleCalculate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await api.calculateNumerology({ fullName, dob, focusArea });
      setResult(data.result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to compute profile.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-3xl border border-[#C59B27]/30 bg-[#0F172A] p-6 text-white shadow-2xl sm:p-8">
      <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#E6C76B]">
        <Calculator className="h-4 w-4" />
        <span>Instant Birth-Date &amp; Name Engine</span>
      </div>
      <h2 className="font-display mt-2 text-2xl font-bold text-white sm:text-3xl">
        Free Numerology Snapshot
      </h2>
      <p className="mt-1.5 text-sm text-slate-300">
        Calculate your Life Path (Bhagyank), Driver Number (Mulank), Expression Number &amp;
        Personal Year immediately.
      </p>

      <form onSubmit={handleCalculate} className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-medium text-slate-300">Full Name</label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g. Rohan Sharma"
            className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#C59B27] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-300">Date of Birth</label>
          <input
            type="date"
            required
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white focus:border-[#C59B27] focus:outline-none"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-slate-300">Primary Guidance Area</label>
          <select
            value={focusArea}
            onChange={(e) => setFocusArea(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white focus:border-[#C59B27] focus:outline-none"
          >
            <option value="career">Career &amp; Educational Guidance</option>
            <option value="job">Job Switch &amp; Growth</option>
            <option value="corporate">Corporate / Business &amp; Financial Strategy</option>
            <option value="marriage">Marriage Horoscope &amp; Compatibility</option>
            <option value="naming">Personal or Brand Naming</option>
            <option value="property">Housewarming / Griha Pravesh</option>
          </select>
        </div>

        {error && (
          <div className="sm:col-span-2 rounded-xl border border-rose-500/40 bg-rose-950/50 px-3.5 py-2 text-xs text-rose-200">
            {error}
          </div>
        )}

        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C59B27] px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-[#B2891E] disabled:opacity-60"
          >
            <Sparkles className="h-4 w-4" />
            {loading ? 'Calculating Matrix...' : 'Generate My Numerology Profile'}
          </button>
        </div>
      </form>

      {result && (
        <div className="mt-6 rounded-2xl border border-[#C59B27]/35 bg-slate-900/80 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <div>
              <div className="text-xs text-slate-400">Analysis for {result.fullName}</div>
              <div className="font-display text-xl font-bold text-[#E6C76B]">
                Life Path {result.lifePath}: {result.lifePathProfile.archetype}
              </div>
            </div>
            <span className="rounded-full bg-[#C59B27]/20 px-3 py-1 text-xs font-semibold text-[#E6C76B]">
              Personal Year {result.personalYear}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl bg-slate-950/80 p-3 text-center">
              <div className="text-[11px] text-slate-400">Life Path</div>
              <div className="mt-0.5 text-xl font-bold text-white">
                {result.lifePath}
                {result.masterNumber ? ` (${result.masterNumber})` : ''}
              </div>
            </div>
            <div className="rounded-xl bg-slate-950/80 p-3 text-center">
              <div className="text-[11px] text-slate-400">Mulank (Driver)</div>
              <div className="mt-0.5 text-xl font-bold text-white">{result.mulank}</div>
            </div>
            <div className="rounded-xl bg-slate-950/80 p-3 text-center">
              <div className="text-[11px] text-slate-400">Expression</div>
              <div className="mt-0.5 text-xl font-bold text-white">
                {result.expressionNumber ?? '—'}
              </div>
            </div>
            <div className="rounded-xl bg-slate-950/80 p-3 text-center">
              <div className="text-[11px] text-slate-400">Chaldean Name</div>
              <div className="mt-0.5 text-xl font-bold text-white">
                {result.chaldeanTotal} ({result.chaldeanRoot ?? '—'})
              </div>
            </div>
          </div>

          <p className="mt-3.5 text-xs leading-relaxed text-slate-300">
            <strong className="text-white">Core Traits:</strong>{' '}
            {result.lifePathProfile.characteristics}
          </p>

          {result.planetaryProfile && (
            <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl border border-white/10 bg-slate-950/70 p-3 text-[11px] sm:grid-cols-4">
              <div>
                <span className="text-slate-400">Ruler:</span>{' '}
                <strong className="text-[#E6C76B]">{result.planetaryProfile.planet}</strong>
              </div>
              <div>
                <span className="text-slate-400">Gemstone:</span>{' '}
                <strong className="text-white">{result.planetaryProfile.gemstone}</strong>
              </div>
              <div>
                <span className="text-slate-400">Rudraksha:</span>{' '}
                <strong className="text-white">{result.planetaryProfile.rudraksha}</strong>
              </div>
              <div>
                <span className="text-slate-400">Lucky Day:</span>{' '}
                <strong className="text-white">{result.planetaryProfile.luckyDays}</strong>
              </div>
            </div>
          )}

          {result.loShu && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-slate-950/60 p-3">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#E6C76B]">
                  Personal Lo Shu 3×3 Grid
                </div>
                <div className="mt-1 text-[11px] text-slate-300">
                  {result.loShu.activePlanes.length > 0
                    ? `Active: ${result.loShu.activePlanes[0]}`
                    : `Missing Numbers: ${result.loShu.missingNumbers.join(', ') || 'None'}`}
                </div>
              </div>
              <div className="grid grid-cols-3 gap-1">
                {result.loShu.grid.flat().map((cell) => (
                  <div
                    key={cell.number}
                    className={`flex h-7 w-7 items-center justify-center rounded-md text-xs font-bold ${
                      cell.present
                        ? 'border border-[#C59B27]/60 bg-[#C59B27]/20 text-[#F3E5AB]'
                        : 'border border-slate-800 bg-slate-900/70 text-slate-600'
                    }`}
                  >
                    {cell.present ? String(cell.number).repeat(Math.min(cell.count, 2)) : cell.number}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-3.5">
            <div className="text-xs text-slate-300">
              Recommended:{' '}
              <span className="font-semibold text-[#E6C76B]">
                {result.recommendedService.title}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Link
                to="/calculators"
                className="inline-flex items-center gap-1 rounded-lg border border-[#C59B27]/40 px-3 py-2 text-xs font-semibold text-[#E6C76B] transition hover:bg-[#C59B27]/15"
              >
                <span>All 5 Calculators</span>
              </Link>
              <Link
                to={`/enquiry?service=${result.recommendedService.id}&dob=${result.dob}`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-xs font-bold text-slate-950 transition hover:bg-[#E6C76B]"
              >
                <span>Book This Consultation</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
