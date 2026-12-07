import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Calculator,
  Car,
  Download,
  Heart,
  Smartphone,
  Sparkles,
  Sun,
} from 'lucide-react';
import { api } from '../api/client';
import { downloadCalculationReportPdf } from '../lib/pdfReceipt';
import type {
  BusinessHouseResult,
  CompatibilityResult,
  MobileNumerologyResult,
  NumerologyResult,
  RashiNameResult,
  VehicleNumerologyResult,
} from '../types';

type CalcTab = 'birth' | 'mobile' | 'vehicle' | 'rashi' | 'compatibility' | 'business';

const TABS: Array<{ id: CalcTab; label: string; icon: typeof Calculator }> = [
  { id: 'birth', label: 'Birth Date & Lo Shu (4 Systems)', icon: Calculator },
  { id: 'mobile', label: 'Mobile Number Numerology', icon: Smartphone },
  { id: 'vehicle', label: 'Vehicle Number Check', icon: Car },
  { id: 'rashi', label: 'Rashi & Nakshatra from Name', icon: Sun },
  { id: 'compatibility', label: 'Marriage & Partner Match', icon: Heart },
  { id: 'business', label: 'Business / Brand / House', icon: Building2 },
];

export function CalculatorsPage() {
  const [activeTab, setActiveTab] = useState<CalcTab>('birth');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  // Tab 1: Birth Date & Lo Shu
  const [fullName, setFullName] = useState('Rohan Sharma');
  const [dob, setDob] = useState('1995-08-15');
  const [focusArea, setFocusArea] = useState('career');
  const [gender, setGender] = useState<'female' | 'male'>('female');
  const [birthResult, setBirthResult] = useState<NumerologyResult | null>(null);

  // Tab 2: Mobile Number
  const [mobileNumber, setMobileNumber] = useState('9845027108');
  const [mobileDob, setMobileDob] = useState('1995-08-15');
  const [mobileResult, setMobileResult] = useState<MobileNumerologyResult | null>(null);

  // Tab 3: Vehicle Number
  const [vehicleNumber, setVehicleNumber] = useState('KA01AB1234');
  const [vehicleDob, setVehicleDob] = useState('1995-08-15');
  const [vehicleResult, setVehicleResult] = useState<VehicleNumerologyResult | null>(null);

  // Tab 4: Rashi from Name
  const [rashiName, setRashiName] = useState('Aarav');
  const [rashiResult, setRashiResult] = useState<RashiNameResult | null>(null);

  // Tab 5: Compatibility
  const [person1Name, setPerson1Name] = useState('Aarav');
  const [person1Dob, setPerson1Dob] = useState('1994-05-14');
  const [person2Name, setPerson2Name] = useState('Ananya');
  const [person2Dob, setPerson2Dob] = useState('1996-09-21');
  const [compatResult, setCompatResult] = useState<CompatibilityResult | null>(null);

  // Tab 6: Business / Brand / House / Signature
  const [bizInput, setBizInput] = useState('Nagaika Tech Ventures');
  const [bizCategory, setBizCategory] = useState<'business' | 'brand' | 'house' | 'signature'>('business');
  const [bizDob, setBizDob] = useState('1995-08-15');
  const [bizResult, setBizResult] = useState<BusinessHouseResult | null>(null);

  const resultRef = useRef<HTMLDivElement | null>(null);

  const downloadPdfForTab = (
    tab: CalcTab,
    payload: {
      birth?: NumerologyResult | null;
      mobile?: MobileNumerologyResult | null;
      vehicle?: VehicleNumerologyResult | null;
      rashi?: RashiNameResult | null;
      compat?: CompatibilityResult | null;
      business?: BusinessHouseResult | null;
    }
  ) => {
    if (tab === 'birth' && payload.birth) {
      const r = payload.birth;
      downloadCalculationReportPdf({
        title: `Numerology Profile: ${r.fullName}`,
        subtitle: `DOB: ${r.dob} | Life Path ${r.lifePath} (${r.lifePathProfile.archetype})`,
        rows: [
          { label: 'Mulank (Driver)', value: String(r.mulank) },
          { label: 'Bhagyank (Destiny)', value: String(r.bhagyank) },
          { label: 'Chaldean Name', value: `${r.chaldeanTotal} (Root ${r.chaldeanRoot ?? '-'})` },
          { label: 'Pythagorean Expression', value: String(r.expressionNumber ?? '-') },
          { label: 'Personal Year', value: String(r.personalYear) },
          { label: 'Ruling Planet', value: r.planetaryProfile?.planet || '-' },
          { label: 'Gemstone / Rudraksha', value: `${r.planetaryProfile?.gemstone || '-'} / ${r.planetaryProfile?.rudraksha || '-'}` },
          { label: 'Lucky Colors & Days', value: `${r.planetaryProfile?.luckyColors || '-'} (${r.planetaryProfile?.luckyDays || '-'})` },
          { label: 'Lo Shu Active Planes', value: r.loShu?.activePlanes.join(', ') || 'Partial Planes' },
          { label: 'Missing Lo Shu Digits', value: r.loShu?.missingNumbers.join(', ') || 'None' },
        ],
        footerNote: r.lifePathProfile.characteristics,
        fileName: `Numerology-Report-${r.fullName.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`,
      });
    } else if (tab === 'mobile' && payload.mobile) {
      const m = payload.mobile;
      downloadCalculationReportPdf({
        title: `Mobile Numerology: ${m.mobileNumber}`,
        subtitle: m.compatibilityStatus,
        rows: [
          { label: 'Compound Total', value: String(m.compoundTotal) },
          { label: 'Root Number', value: String(m.rootNumber) },
          { label: 'Compatibility Score', value: `${m.compatibilityScore}%` },
          { label: 'Planetary Ruler', value: m.planet },
          { label: 'Harmonizing Colors', value: m.luckyColors },
        ],
        footerNote: m.vibration,
        fileName: `Mobile-Numerology-${m.mobileNumber}.pdf`,
      });
    } else if (tab === 'vehicle' && payload.vehicle) {
      const v = payload.vehicle;
      downloadCalculationReportPdf({
        title: `Vehicle Numerology: ${v.vehicleNumber}`,
        subtitle: v.compatibilityStatus,
        rows: [
          { label: 'Chaldean + Digit Sum', value: String(v.compoundTotal) },
          { label: 'Vehicle Root Number', value: String(v.rootNumber) },
          { label: 'Safety Harmony Score', value: `${v.compatibilityScore}%` },
          { label: 'Ruling Planet', value: v.planet },
        ],
        footerNote: v.vibration,
        fileName: `Vehicle-Numerology-${v.vehicleNumber}.pdf`,
      });
    } else if (tab === 'rashi' && payload.rashi) {
      const r = payload.rashi;
      downloadCalculationReportPdf({
        title: `Vedic Rashi & Nakshatra: ${r.name}`,
        subtitle: `${r.rashi} (Lord: ${r.lord})`,
        rows: [
          { label: 'Nakshatra', value: r.nakshatra },
          { label: 'Gemstone', value: r.gemstone },
          { label: 'Rudraksha', value: r.rudraksha },
          { label: 'Yantra', value: r.yantra },
          { label: 'Auspicious Day', value: r.luckyDay },
          { label: 'Chaldean / Expression', value: `${r.chaldeanTotal} (${r.chaldeanRoot ?? '-'}) / ${r.expressionNumber ?? '-'}` },
        ],
        fileName: `Rashi-Report-${r.name.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`,
      });
    } else if (tab === 'compatibility' && payload.compat) {
      const c = payload.compat;
      downloadCalculationReportPdf({
        title: `Compatibility Match: ${c.person1.name} & ${c.person2.name}`,
        subtitle: `${c.verdict} (${c.score}%)`,
        rows: [
          { label: c.person1.name, value: `DOB ${c.person1.dob} | Mulank ${c.person1.mulank} | Bhagyank ${c.person1.bhagyank}` },
          { label: c.person2.name, value: `DOB ${c.person2.dob} | Mulank ${c.person2.mulank} | Bhagyank ${c.person2.bhagyank}` },
          { label: 'Overall Score', value: `${c.score}% (${c.verdict})` },
        ],
        footerNote: c.guidance,
        fileName: `Compatibility-${c.person1.name}-${c.person2.name}.pdf`.replace(/[^a-zA-Z0-9.-]/g, '_'),
      });
    } else if (tab === 'business' && payload.business) {
      const b = payload.business;
      downloadCalculationReportPdf({
        title: `${b.category.toUpperCase()} Analysis: ${b.input}`,
        subtitle: `${b.compatibilityStatus} (${b.compatibilityScore}%)`,
        rows: [
          { label: 'Chaldean Total / Root', value: `${b.chaldeanTotal} (Root ${b.rootNumber})` },
          { label: 'Pythagorean Total / Root', value: `${b.pythagoreanTotal} (Root ${b.pythagoreanRoot})` },
          { label: 'Planetary Ruler', value: b.planet },
          { label: 'Lucky Colors', value: b.luckyColors },
        ],
        footerNote: b.vibration,
        fileName: `Business-House-Report-${b.rootNumber}.pdf`,
      });
    }
  };

  const runCalculation = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setStatusMsg('');
    setLoading(true);
    try {
      if (activeTab === 'birth') {
        const res = await api.calculateNumerology({ fullName, dob, focusArea, gender });
        setBirthResult(res.result);
        downloadPdfForTab('birth', { birth: res.result });
      } else if (activeTab === 'mobile') {
        const res = await api.calculateMobileNumerology({ mobileNumber, dob: mobileDob });
        setMobileResult(res.result);
        downloadPdfForTab('mobile', { mobile: res.result });
      } else if (activeTab === 'vehicle') {
        const res = await api.calculateVehicleNumerology({ vehicleNumber, dob: vehicleDob });
        setVehicleResult(res.result);
        downloadPdfForTab('vehicle', { vehicle: res.result });
      } else if (activeTab === 'rashi') {
        const res = await api.calculateRashiFromName({ name: rashiName });
        setRashiResult(res.result);
        downloadPdfForTab('rashi', { rashi: res.result });
      } else if (activeTab === 'compatibility') {
        const res = await api.calculateCompatibility({
          person1Name,
          person1Dob,
          person2Name,
          person2Dob,
        });
        setCompatResult(res.result);
        downloadPdfForTab('compatibility', { compat: res.result });
      } else if (activeTab === 'business') {
        const res = await api.calculateBusinessOrHouse({
          input: bizInput,
          category: bizCategory,
          dob: bizDob,
        });
        setBizResult(res.result);
        downloadPdfForTab('business', { business: res.result });
      }
      setStatusMsg('Calculation complete & PDF Report downloaded!');
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 80);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to calculate.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E6C76B]">
          <Sparkles className="h-4 w-4" />
          <span>Vedic &amp; Numerology Calculation Suite</span>
        </div>
        <h1 className="font-display mt-2 text-4xl font-bold text-white sm:text-5xl">
          Numerology &amp; Vedic Calculators
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
          Explore Mulank, Bhagyank, Personal Lo Shu 3×3 Grid, Chaldean &amp; Pythagorean Name
          Science, Mobile &amp; Vehicle Number Vibrations, Rashi &amp; Nakshatra from Name, and
          Marriage Compatibility.
        </p>
      </div>

      {/* Calculator Tabs */}
      <div className="mt-8 flex flex-wrap gap-2">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => {
              setActiveTab(id);
              setError('');
            }}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
              activeTab === id
                ? 'bg-gradient-to-r from-[#C59B27] to-[#E6C76B] text-slate-950 shadow-lg'
                : 'border border-white/15 bg-slate-900/70 text-slate-300 hover:border-[#C59B27]/60 hover:text-white'
            }`}
          >
            <Icon className="h-4 w-4" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {/* Active Calculator Card */}
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Form Panel */}
        <form
          onSubmit={runCalculation}
          className="rounded-3xl border border-white/10 bg-white p-6 text-slate-900 shadow-xl sm:p-8 lg:col-span-5"
        >
          <h2 className="font-display text-2xl font-bold text-slate-950">
            {TABS.find((t) => t.id === activeTab)?.label}
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            Enter your details below for an instant multi-system calculation.
          </p>

          <div className="mt-5 space-y-4">
            {activeTab === 'birth' && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Full Name</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Rohan Sharma"
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Date of Birth</label>
                  <input
                    type="date"
                    required
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Focus Area</label>
                  <select
                    value={focusArea}
                    onChange={(e) => setFocusArea(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  >
                    <option value="career">Career &amp; Educational Guidance</option>
                    <option value="job">Job Switch &amp; Growth</option>
                    <option value="corporate">Corporate / Business Strategy</option>
                    <option value="marriage">Marriage Compatibility</option>
                    <option value="naming">Personal or Brand Naming</option>
                    <option value="property">Griha Pravesh / Property</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Gender (for Kua Number)
                  </label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value as 'female' | 'male')}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  >
                    <option value="female">Female</option>
                    <option value="male">Male</option>
                  </select>
                </div>
              </>
            )}

            {activeTab === 'mobile' && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    10-Digit Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="e.g. 9845027108"
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Your Date of Birth (for Compatibility Score)
                  </label>
                  <input
                    type="date"
                    value={mobileDob}
                    onChange={(e) => setMobileDob(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </>
            )}

            {activeTab === 'vehicle' && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Vehicle Registration Number *
                  </label>
                  <input
                    type="text"
                    required
                    value={vehicleNumber}
                    onChange={(e) => setVehicleNumber(e.target.value)}
                    placeholder="e.g. KA01AB1234"
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm uppercase"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Owner Date of Birth (for Alignment Check)
                  </label>
                  <input
                    type="date"
                    value={vehicleDob}
                    onChange={(e) => setVehicleDob(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </>
            )}

            {activeTab === 'rashi' && (
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  First Name / Calling Name *
                </label>
                <input
                  type="text"
                  required
                  value={rashiName}
                  onChange={(e) => setRashiName(e.target.value)}
                  placeholder="e.g. Aarav, Priya, Vikram"
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
                <p className="mt-1.5 text-[11px] text-slate-500">
                  Calculates Vedic Rashi, Lord, Nakshatra, Gemstone, Rudraksha, and Yantra from
                  your name&apos;s starting syllable &amp; Chaldean sound value.
                </p>
              </div>
            )}

            {activeTab === 'compatibility' && (
              <>
                <div className="rounded-2xl bg-[#FAF8F5] p-3.5 space-y-2.5 border border-slate-200">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#8F6B12]">
                    Person 1
                  </div>
                  <input
                    type="text"
                    required
                    value={person1Name}
                    onChange={(e) => setPerson1Name(e.target.value)}
                    placeholder="Partner 1 Name"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
                  />
                  <input
                    type="date"
                    required
                    value={person1Dob}
                    onChange={(e) => setPerson1Dob(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
                  />
                </div>

                <div className="rounded-2xl bg-[#FAF8F5] p-3.5 space-y-2.5 border border-slate-200">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#8F6B12]">
                    Person 2
                  </div>
                  <input
                    type="text"
                    required
                    value={person2Name}
                    onChange={(e) => setPerson2Name(e.target.value)}
                    placeholder="Partner 2 Name"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
                  />
                  <input
                    type="date"
                    required
                    value={person2Dob}
                    onChange={(e) => setPerson2Dob(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
                  />
                </div>
              </>
            )}

            {activeTab === 'business' && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Analysis Type
                  </label>
                  <select
                    value={bizCategory}
                    onChange={(e) =>
                      setBizCategory(e.target.value as 'business' | 'brand' | 'house' | 'signature')
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  >
                    <option value="business">Business / Company Name</option>
                    <option value="brand">Brand / Product Name</option>
                    <option value="house">House / Flat Number</option>
                    <option value="signature">Personal Signature Name</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Name or House Number *
                  </label>
                  <input
                    type="text"
                    required
                    value={bizInput}
                    onChange={(e) => setBizInput(e.target.value)}
                    placeholder="e.g. Nagaika Tech Ventures or Flat 402"
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Owner Date of Birth (for Alignment Score)
                  </label>
                  <input
                    type="date"
                    value={bizDob}
                    onChange={(e) => setBizDob(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </>
            )}

            {error && (
              <div className="rounded-xl border border-rose-300 bg-rose-50 px-3 py-2 text-xs text-rose-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-5 py-3 text-sm font-bold text-[#E6C76B] transition hover:bg-slate-800 disabled:opacity-60"
            >
              <Sparkles className="h-4 w-4" />
              <span>{loading ? 'Calculating...' : 'Calculate Now'}</span>
            </button>
            {statusMsg && (
              <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800">
                ✓ {statusMsg}
              </div>
            )}
          </div>
        </form>

        {/* Results Panel */}
        <div
          ref={resultRef}
          className="glass-panel rounded-3xl p-6 text-white sm:p-8 lg:col-span-7"
        >
          {activeTab === 'birth' && birthResult && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <div className="text-xs text-slate-400">4-System Numerology Report for {birthResult.fullName}</div>
                  <h3 className="font-display text-2xl font-bold text-[#F3E5AB]">
                    Life Path {birthResult.lifePath}: {birthResult.lifePathProfile.archetype}
                  </h3>
                </div>
                <span className="rounded-full bg-[#C59B27]/20 px-3 py-1 text-xs font-bold text-[#E6C76B]">
                  Year {birthResult.personalYear} • Month {birthResult.personalMonth ?? '-'} • Day{' '}
                  {birthResult.personalDay ?? '-'}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div className="rounded-2xl bg-slate-950/70 p-3.5 text-center">
                  <div className="text-[11px] text-slate-400">Mulank (Driver)</div>
                  <div className="mt-1 text-2xl font-bold text-white">{birthResult.mulank}</div>
                  {birthResult.mulankFormula && (
                    <div className="mt-0.5 text-[10px] text-[#E6C76B]">{birthResult.mulankFormula}</div>
                  )}
                </div>
                <div className="rounded-2xl bg-slate-950/70 p-3.5 text-center">
                  <div className="text-[11px] text-slate-400">Bhagyank (Destiny)</div>
                  <div className="mt-1 text-2xl font-bold text-white">{birthResult.bhagyank}</div>
                  {birthResult.bhagyankFormula && (
                    <div className="mt-0.5 text-[10px] text-[#E6C76B]">{birthResult.bhagyankFormula}</div>
                  )}
                </div>
                <div className="rounded-2xl bg-slate-950/70 p-3.5 text-center">
                  <div className="text-[11px] text-slate-400">Chaldean Name</div>
                  <div className="mt-1 text-2xl font-bold text-white">
                    {birthResult.chaldeanTotal} ({birthResult.chaldeanRoot ?? '—'})
                  </div>
                </div>
                <div className="rounded-2xl bg-slate-950/70 p-3.5 text-center">
                  <div className="text-[11px] text-slate-400">Pythagorean</div>
                  <div className="mt-1 text-2xl font-bold text-white">
                    {birthResult.expressionNumber ?? '—'}
                  </div>
                </div>
                <div className="rounded-2xl bg-slate-950/70 p-3.5 text-center">
                  <div className="text-[11px] text-slate-400">Kua Number</div>
                  <div className="mt-1 text-2xl font-bold text-[#F3E5AB]">
                    {birthResult.kuaNumber ?? '—'}
                  </div>
                </div>
                <div className="rounded-2xl bg-slate-950/70 p-3.5 text-center">
                  <div className="text-[11px] text-slate-400">Soul Urge / Personality</div>
                  <div className="mt-1 text-2xl font-bold text-white">
                    {birthResult.soulUrge ?? '—'} / {birthResult.personalityNumber ?? '—'}
                  </div>
                </div>
              </div>

              {birthResult.loShu && (
                <div className="grid gap-5 rounded-2xl border border-white/10 bg-slate-950/60 p-5 sm:grid-cols-12">
                  <div className="sm:col-span-5">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#E6C76B]">
                      Lo Shu 3×3 Grid
                    </div>
                    <div className="mt-3 grid grid-cols-3 gap-2">
                      {birthResult.loShu.grid.flat().map((cell) => (
                        <div
                          key={cell.number}
                          className={`flex h-12 items-center justify-center rounded-xl text-sm font-bold ${
                            cell.present
                              ? 'border border-[#C59B27] bg-[#C59B27]/20 text-[#F3E5AB]'
                              : 'border border-slate-800 bg-slate-900/70 text-slate-600'
                          }`}
                        >
                          {cell.present
                            ? String(cell.number).repeat(Math.min(cell.count, 3))
                            : cell.number}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="sm:col-span-7 space-y-2 text-xs">
                    <div className="font-bold text-white">Active Planes &amp; Yoga Lines:</div>
                    {birthResult.loShu.activePlanes.length > 0 ? (
                      <ul className="space-y-1 text-emerald-300">
                        {birthResult.loShu.activePlanes.map((p) => (
                          <li key={p}>• {p}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-slate-300">
                        Partial planes detected — remedies can strengthen missing digits.
                      </p>
                    )}
                    <div className="pt-2 text-slate-300">
                      <strong className="text-white">Missing Digits:</strong>{' '}
                      {birthResult.loShu.missingNumbers.join(', ') || 'None (Complete Grid)'}
                    </div>
                  </div>
                </div>
              )}

              {birthResult.planetaryProfile && (
                <div className="grid gap-3 rounded-2xl border border-[#C59B27]/30 bg-[#C59B27]/10 p-4 text-xs sm:grid-cols-2">
                  <div>
                    <span className="text-slate-300">Ruling Planet:</span>{' '}
                    <strong className="text-[#F3E5AB]">{birthResult.planetaryProfile.planet}</strong>
                  </div>
                  <div>
                    <span className="text-slate-300">Gemstone:</span>{' '}
                    <strong className="text-white">{birthResult.planetaryProfile.gemstone}</strong>
                  </div>
                  <div>
                    <span className="text-slate-300">Rudraksha:</span>{' '}
                    <strong className="text-white">{birthResult.planetaryProfile.rudraksha}</strong>
                  </div>
                  <div>
                    <span className="text-slate-300">Yantra:</span>{' '}
                    <strong className="text-white">{birthResult.planetaryProfile.yantra}</strong>
                  </div>
                  <div>
                    <span className="text-slate-300">Lucky Colors:</span>{' '}
                    <strong className="text-white">{birthResult.planetaryProfile.luckyColors}</strong>
                  </div>
                  <div>
                    <span className="text-slate-300">Lucky Days:</span>{' '}
                    <strong className="text-white">{birthResult.planetaryProfile.luckyDays}</strong>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'mobile' && mobileResult && (
            <div className="space-y-5">
              <div className="border-b border-white/10 pb-4">
                <div className="text-xs text-slate-400">Mobile Vibration Analysis</div>
                <h3 className="font-display text-2xl font-bold text-[#F3E5AB]">
                  {mobileResult.mobileNumber} — {mobileResult.compatibilityStatus}
                </h3>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="rounded-2xl bg-slate-950/70 p-4 text-center">
                  <div className="text-xs text-slate-400">Compound Total</div>
                  <div className="mt-1 text-2xl font-bold">{mobileResult.compoundTotal}</div>
                </div>
                <div className="rounded-2xl bg-slate-950/70 p-4 text-center">
                  <div className="text-xs text-slate-400">Root Number</div>
                  <div className="mt-1 text-2xl font-bold text-[#E6C76B]">{mobileResult.rootNumber}</div>
                </div>
                <div className="rounded-2xl bg-slate-950/70 p-4 text-center">
                  <div className="text-xs text-slate-400">Compatibility</div>
                  <div className="mt-1 text-2xl font-bold text-emerald-400">
                    {mobileResult.compatibilityScore}%
                  </div>
                </div>
              </div>
              <div className="rounded-2xl bg-slate-950/60 p-4 text-sm space-y-2">
                <div>
                  <span className="text-slate-400">Planetary Ruler:</span>{' '}
                  <strong className="text-[#F3E5AB]">{mobileResult.planet}</strong>
                </div>
                <div>
                  <span className="text-slate-400">Vibration Focus:</span>{' '}
                  <span className="text-slate-200">{mobileResult.vibration}</span>
                </div>
                <div>
                  <span className="text-slate-400">Harmonizing Colors:</span>{' '}
                  <span className="text-slate-200">{mobileResult.luckyColors}</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'vehicle' && vehicleResult && (
            <div className="space-y-5">
              <div className="border-b border-white/10 pb-4">
                <div className="text-xs text-slate-400">Vehicle Plate Numerology</div>
                <h3 className="font-display text-2xl font-bold text-[#F3E5AB]">
                  {vehicleResult.vehicleNumber} — {vehicleResult.compatibilityStatus}
                </h3>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="rounded-2xl bg-slate-950/70 p-4 text-center">
                  <div className="text-xs text-slate-400">Chaldean + Digit Sum</div>
                  <div className="mt-1 text-2xl font-bold">{vehicleResult.compoundTotal}</div>
                </div>
                <div className="rounded-2xl bg-slate-950/70 p-4 text-center">
                  <div className="text-xs text-slate-400">Vehicle Root</div>
                  <div className="mt-1 text-2xl font-bold text-[#E6C76B]">{vehicleResult.rootNumber}</div>
                </div>
                <div className="rounded-2xl bg-slate-950/70 p-4 text-center">
                  <div className="text-xs text-slate-400">Safety Harmony</div>
                  <div className="mt-1 text-2xl font-bold text-emerald-400">
                    {vehicleResult.compatibilityScore}%
                  </div>
                </div>
              </div>
              <div className="rounded-2xl bg-slate-950/60 p-4 text-sm space-y-2">
                <div>
                  <span className="text-slate-400">Ruling Planet:</span>{' '}
                  <strong className="text-[#F3E5AB]">{vehicleResult.planet}</strong>
                </div>
                <p className="text-slate-200">{vehicleResult.vibration}</p>
              </div>
            </div>
          )}

          {activeTab === 'rashi' && rashiResult && (
            <div className="space-y-5">
              <div className="border-b border-white/10 pb-4">
                <div className="text-xs text-slate-400">Vedic Name &amp; Avakahada Analysis</div>
                <h3 className="font-display text-2xl font-bold text-[#F3E5AB]">
                  {rashiResult.name} → {rashiResult.rashi}
                </h3>
              </div>
              <div className="grid gap-3 rounded-2xl bg-slate-950/60 p-5 text-sm sm:grid-cols-2">
                <div>
                  <span className="text-slate-400">Rashi Lord:</span>{' '}
                  <strong className="text-[#E6C76B]">{rashiResult.lord}</strong>
                </div>
                <div>
                  <span className="text-slate-400">Likely Nakshatra:</span>{' '}
                  <strong className="text-white">{rashiResult.nakshatra}</strong>
                </div>
                <div>
                  <span className="text-slate-400">Gemstone:</span>{' '}
                  <strong className="text-white">{rashiResult.gemstone}</strong>
                </div>
                <div>
                  <span className="text-slate-400">Rudraksha:</span>{' '}
                  <strong className="text-white">{rashiResult.rudraksha}</strong>
                </div>
                <div>
                  <span className="text-slate-400">Yantra:</span>{' '}
                  <strong className="text-white">{rashiResult.yantra}</strong>
                </div>
                <div>
                  <span className="text-slate-400">Auspicious Day:</span>{' '}
                  <strong className="text-white">{rashiResult.luckyDay}</strong>
                </div>
                <div>
                  <span className="text-slate-400">Chaldean Name Sum:</span>{' '}
                  <strong className="text-white">
                    {rashiResult.chaldeanTotal} ({rashiResult.chaldeanRoot})
                  </strong>
                </div>
                <div>
                  <span className="text-slate-400">Expression Number:</span>{' '}
                  <strong className="text-white">{rashiResult.expressionNumber}</strong>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'compatibility' && compatResult && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <div className="text-xs text-slate-400">Relationship &amp; Marriage Match</div>
                  <h3 className="font-display text-2xl font-bold text-[#F3E5AB]">
                    {compatResult.verdict}
                  </h3>
                </div>
                <div className="rounded-2xl bg-[#C59B27]/20 px-4 py-2 text-2xl font-bold text-[#E6C76B]">
                  {compatResult.score}%
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {[compatResult.person1, compatResult.person2].map((p, idx) => (
                  <div key={idx} className="rounded-2xl bg-slate-950/60 p-4 text-xs space-y-1.5">
                    <div className="text-sm font-bold text-white">{p.name}</div>
                    <div className="text-slate-400">DOB: {p.dob}</div>
                    <div>
                      Mulank: <strong className="text-[#E6C76B]">{p.mulank}</strong> ({p.planet})
                    </div>
                    <div>
                      Bhagyank: <strong className="text-white">{p.bhagyank}</strong> | Name Root:{' '}
                      <strong className="text-white">{p.chaldeanRoot ?? '—'}</strong>
                    </div>
                  </div>
                ))}
              </div>
              <p className="rounded-2xl bg-slate-950/50 p-4 text-xs leading-relaxed text-slate-200">
                {compatResult.guidance}
              </p>
              {compatResult.p1LoShu && compatResult.p2LoShu && (
                <div className="grid gap-4 rounded-2xl border border-white/10 bg-slate-950/60 p-4 sm:grid-cols-2">
                  {[
                    { label: compatResult.person1.name, grid: compatResult.p1LoShu.grid },
                    { label: compatResult.person2.name, grid: compatResult.p2LoShu.grid },
                  ].map((item, idx) => (
                    <div key={idx}>
                      <div className="mb-2 text-[11px] font-bold text-[#E6C76B]">
                        {item.label} Lo Shu Grid
                      </div>
                      <div className="grid grid-cols-3 gap-1.5">
                        {item.grid.flat().map((c) => (
                          <div
                            key={c.number}
                            className={`flex h-8 items-center justify-center rounded-lg text-xs font-bold ${
                              c.present
                                ? 'border border-[#C59B27]/60 bg-[#C59B27]/20 text-[#F3E5AB]'
                                : 'border border-slate-800 bg-slate-900/70 text-slate-600'
                            }`}
                          >
                            {c.present ? String(c.number).repeat(Math.min(c.count, 2)) : c.number}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'business' && bizResult && (
            <div className="space-y-5">
              <div className="border-b border-white/10 pb-4">
                <div className="text-xs uppercase text-slate-400">
                  {bizResult.category} Numerology Analysis
                </div>
                <h3 className="font-display text-2xl font-bold text-[#F3E5AB]">
                  {bizResult.input} — {bizResult.compatibilityStatus}
                </h3>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="rounded-2xl bg-slate-950/70 p-4 text-center">
                  <div className="text-xs text-slate-400">Chaldean Sum</div>
                  <div className="mt-1 text-2xl font-bold">
                    {bizResult.chaldeanTotal} ({bizResult.rootNumber})
                  </div>
                </div>
                <div className="rounded-2xl bg-slate-950/70 p-4 text-center">
                  <div className="text-xs text-slate-400">Pythagorean</div>
                  <div className="mt-1 text-2xl font-bold text-[#E6C76B]">
                    {bizResult.pythagoreanTotal} ({bizResult.pythagoreanRoot})
                  </div>
                </div>
                <div className="rounded-2xl bg-slate-950/70 p-4 text-center">
                  <div className="text-xs text-slate-400">Alignment</div>
                  <div className="mt-1 text-2xl font-bold text-emerald-400">
                    {bizResult.compatibilityScore}%
                  </div>
                </div>
              </div>
              <div className="rounded-2xl bg-slate-950/60 p-4 text-sm space-y-2">
                <div>
                  <span className="text-slate-400">Planetary Ruler:</span>{' '}
                  <strong className="text-[#F3E5AB]">{bizResult.planet}</strong>
                </div>
                <div>
                  <span className="text-slate-400">Brand Colors:</span>{' '}
                  <span className="text-slate-200">{bizResult.luckyColors}</span>
                </div>
                <p className="text-slate-300 text-xs">{bizResult.vibration}</p>
              </div>
            </div>
          )}

          {/* Empty State before user clicks Calculate */}
          {((activeTab === 'birth' && !birthResult) ||
            (activeTab === 'mobile' && !mobileResult) ||
            (activeTab === 'vehicle' && !vehicleResult) ||
            (activeTab === 'rashi' && !rashiResult) ||
            (activeTab === 'compatibility' && !compatResult) ||
            (activeTab === 'business' && !bizResult)) && (
            <div className="flex h-full min-h-[280px] flex-col items-center justify-center text-center">
              <Calculator className="h-12 w-12 text-[#C59B27]/70" />
              <h3 className="font-display mt-4 text-2xl font-bold text-white">
                Ready to Calculate
              </h3>
              <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-300">
                Fill in the inputs on the left and click <strong>Calculate Now</strong> to generate
                your personalized Vedic &amp; Numerology report.
              </p>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
            <span className="text-xs text-slate-300">
              Want a detailed 1-on-1 remedy &amp; date-correction consultation?
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {((activeTab === 'birth' && birthResult) ||
                (activeTab === 'mobile' && mobileResult) ||
                (activeTab === 'vehicle' && vehicleResult) ||
                (activeTab === 'rashi' && rashiResult) ||
                (activeTab === 'compatibility' && compatResult) ||
                (activeTab === 'business' && bizResult)) && (
                <button
                  type="button"
                  onClick={() =>
                    downloadPdfForTab(activeTab, {
                      birth: birthResult,
                      mobile: mobileResult,
                      vehicle: vehicleResult,
                      rashi: rashiResult,
                      compat: compatResult,
                      business: bizResult,
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#C59B27]/60 bg-slate-900 px-4 py-2 text-xs font-bold text-[#E6C76B] transition hover:bg-[#C59B27]/15"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download PDF Report</span>
                </button>
              )}
              <Link
                to="/enquiry"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#C59B27] px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-[#E6C76B]"
              >
                <span>Book Consultation</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
