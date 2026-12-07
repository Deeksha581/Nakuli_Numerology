import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  Download,
  Hand,
  ShieldAlert,
  Sparkles,
  Upload,
} from 'lucide-react';
import { downloadCalculationReportPdf } from '../lib/pdfReceipt';

interface PalmReport {
  handSide: 'Left & Right' | 'Left' | 'Right';
  heartLine: string;
  headLine: string;
  lifeLine: string;
  markings: string[];
  summary: string;
}

export function PalmistryPage() {
  const [leftImage, setLeftImage] = useState<string>('');
  const [rightImage, setRightImage] = useState<string>('');
  const [heartType, setHeartType] = useState('Long & Curved (Expressive & Empathetic)');
  const [headType, setHeadType] = useState('Deep & Straight (Analytical & Practical)');
  const [lifeType, setLifeType] = useState('Wide & Clear Arc (Strong Vitality & Drive)');
  const [marking, setMarking] = useState('Star / Sun Mount Clarity (Leadership & Recognition)');
  const [showOverlay, setShowOverlay] = useState(true);
  const [report, setReport] = useState<PalmReport | null>(null);

  const handleImageUpload = (side: 'left' | 'right', file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        if (side === 'left') setLeftImage(reader.result);
        else setRightImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const generateReport = (e: React.FormEvent) => {
    e.preventDefault();
    const handSide: PalmReport['handSide'] =
      leftImage && rightImage ? 'Left & Right' : leftImage ? 'Left' : rightImage ? 'Right' : 'Left & Right';

    const generated: PalmReport = {
      handSide,
      heartLine: heartType,
      headLine: headType,
      lifeLine: lifeType,
      markings: [marking],
      summary: `Traditional palmistry reading combining ${handSide} palm inspection: your Heart Line (${heartType.split('(')[0].trim()}), Head Line (${headType.split('(')[0].trim()}), and Life Line (${lifeType.split('(')[0].trim()}) indicate balanced emotional intuition, structured career focus, and steady executive momentum.`,
    };
    setReport(generated);
    downloadCalculationReportPdf({
      title: 'Traditional Palmistry & Hand Analysis Report',
      subtitle: `Inspected: ${generated.handSide} Palm | Nagaika, Nakuli Numerology`,
      rows: [
        { label: 'Heart Line', value: generated.heartLine },
        { label: 'Head Line', value: generated.headLine },
        { label: 'Life Line', value: generated.lifeLine },
        { label: 'Key Marking', value: generated.markings.join(', ') },
      ],
      footerNote: 'Traditional palmistry guidance only — not medical or scientific predictions.',
      fileName: 'Nagaika-Palmistry-Report.pdf',
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E6C76B]">
          <Hand className="h-4 w-4" />
          <span>Traditional Palmistry &amp; Hand Scanning</span>
        </div>
        <h1 className="font-display mt-2 text-4xl font-bold text-white sm:text-5xl">
          Palmistry &amp; Palm Line Analysis
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
          Capture or upload your Left and Right palm photos, inspect annotated Heart, Head, and
          Life lines, compare natural potential vs. active karma, and download your traditional
          palmistry PDF report.
        </p>
      </div>

      {/* Disclaimer */}
      <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#C59B27]/40 bg-[#C59B27]/10 p-4 text-xs text-slate-200">
        <ShieldAlert className="h-4 w-4 shrink-0 text-[#E6C76B]" />
        <span>
          <strong>Traditional Advisory Notice:</strong> All palmistry insights are presented as
          traditional symbolic palmistry guidance for self-reflection — not medical, legal, or
          scientifically validated predictions.
        </span>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Upload & Line Selection */}
        <form
          onSubmit={generateReport}
          className="rounded-3xl border border-white/10 bg-white p-6 text-slate-900 shadow-xl sm:p-8 lg:col-span-6 space-y-5"
        >
          <h2 className="font-display text-2xl font-bold text-slate-950">
            1. Capture or Upload Palm Photos
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { side: 'left' as const, label: 'Left Hand (Potential)', img: leftImage },
              { side: 'right' as const, label: 'Right Hand (Active Karma)', img: rightImage },
            ].map((item) => (
              <div
                key={item.side}
                className="rounded-2xl border border-dashed border-slate-300 bg-[#FAF8F5] p-4 text-center"
              >
                <div className="text-xs font-bold text-slate-800">{item.label}</div>
                {item.img ? (
                  <div className="relative mt-3 overflow-hidden rounded-xl border border-slate-200 bg-slate-950">
                    <img
                      src={item.img}
                      alt={item.label}
                      className="h-44 w-full object-cover"
                    />
                    {showOverlay && (
                      <svg
                        viewBox="0 0 200 200"
                        className="pointer-events-none absolute inset-0 h-full w-full"
                      >
                        <path d="M 30 70 Q 100 55 165 75" stroke="#F43F5E" strokeWidth="2.5" fill="none" />
                        <path d="M 35 100 Q 100 105 160 120" stroke="#38BDF8" strokeWidth="2.5" fill="none" />
                        <path d="M 55 85 Q 75 135 60 180" stroke="#E6C76B" strokeWidth="2.5" fill="none" />
                      </svg>
                    )}
                  </div>
                ) : (
                  <div className="mt-3 flex h-36 flex-col items-center justify-center rounded-xl bg-white text-slate-400">
                    <Camera className="h-7 w-7" />
                    <span className="mt-1 text-[11px]">No photo uploaded</span>
                  </div>
                )}

                <label className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#0F172A] px-3.5 py-2 text-[11px] font-bold text-[#E6C76B] hover:bg-slate-800">
                  <Upload className="h-3.5 w-3.5" />
                  <span>{item.img ? 'Change Photo' : 'Upload / Camera'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    capture="environment"
                    onChange={(e) => handleImageUpload(item.side, e.target.files?.[0])}
                    className="hidden"
                  />
                </label>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2 text-xs">
            <span className="font-semibold text-slate-700">
              Show Annotated Palm Line Overlay (Heart / Head / Life)
            </span>
            <input
              type="checkbox"
              checked={showOverlay}
              onChange={(e) => setShowOverlay(e.target.checked)}
              className="h-4 w-4 accent-[#C59B27]"
            />
          </div>

          <div className="space-y-3 border-t border-slate-100 pt-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#8F6B12]">
              2. Palm Line &amp; Mount Observations
            </h3>
            <div>
              <label className="block text-xs font-semibold text-slate-700">Heart Line</label>
              <select
                value={heartType}
                onChange={(e) => setHeartType(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
              >
                <option>Long &amp; Curved (Expressive &amp; Empathetic)</option>
                <option>Straight &amp; Balanced (Practical &amp; Loyal)</option>
                <option>Chained / Branched (Creative &amp; Sensitive)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">Head Line</label>
              <select
                value={headType}
                onChange={(e) => setHeadType(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
              >
                <option>Deep &amp; Straight (Analytical &amp; Practical)</option>
                <option>Sloping Toward Moon Mount (Imaginative &amp; Intuitive)</option>
                <option>Forked Writer&apos;s Fork (Versatile Strategist)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">Life Line</label>
              <select
                value={lifeType}
                onChange={(e) => setLifeType(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
              >
                <option>Wide &amp; Clear Arc (Strong Vitality &amp; Drive)</option>
                <option>Double / Sister Line (Strong Support &amp; Resilience)</option>
                <option>Upward Branches (Career Milestones &amp; Growth)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">Major Marking / Mount</label>
              <select
                value={marking}
                onChange={(e) => setMarking(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
              >
                <option>Star / Sun Mount Clarity (Leadership &amp; Recognition)</option>
                <option>Money Triangle (Financial Discipline &amp; Savings)</option>
                <option>Mystic Cross (Intuition &amp; Spiritual Insight)</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C59B27] px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-[#E6C76B]"
          >
            <Sparkles className="h-4 w-4" />
            <span>Generate Palm Analysis &amp; PDF Report</span>
          </button>
        </form>

        {/* Interpretation Panel */}
        <div className="glass-panel rounded-3xl p-6 text-white sm:p-8 lg:col-span-6">
          <h2 className="font-display text-2xl font-bold text-[#F3E5AB]">
            Palmistry Interpretation Studio
          </h2>
          {report ? (
            <div className="mt-5 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>{report.handSide} Palm Report Generated &amp; PDF Downloaded</span>
              </div>

              <div className="space-y-3 rounded-2xl bg-slate-950/60 p-4 text-xs">
                <div>
                  <span className="font-bold text-rose-400">Heart Line:</span>{' '}
                  <span className="text-slate-200">{report.heartLine}</span>
                </div>
                <div>
                  <span className="font-bold text-sky-400">Head Line:</span>{' '}
                  <span className="text-slate-200">{report.headLine}</span>
                </div>
                <div>
                  <span className="font-bold text-[#E6C76B]">Life Line:</span>{' '}
                  <span className="text-slate-200">{report.lifeLine}</span>
                </div>
                <div>
                  <span className="font-bold text-emerald-400">Major Marking:</span>{' '}
                  <span className="text-slate-200">{report.markings.join(', ')}</span>
                </div>
              </div>

              <p className="rounded-2xl border border-white/10 bg-slate-900/60 p-4 text-xs leading-relaxed text-slate-300">
                {report.summary}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    downloadCalculationReportPdf({
                      title: 'Traditional Palmistry & Hand Analysis Report',
                      subtitle: `Inspected: ${report.handSide} Palm | Nagaika, Nakuli Numerology`,
                      rows: [
                        { label: 'Heart Line', value: report.heartLine },
                        { label: 'Head Line', value: report.headLine },
                        { label: 'Life Line', value: report.lifeLine },
                        { label: 'Key Marking', value: report.markings.join(', ') },
                      ],
                      footerNote:
                        'Traditional palmistry guidance only — not medical or scientific predictions.',
                      fileName: 'Nagaika-Palmistry-Report.pdf',
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#C59B27] px-4 py-2.5 text-xs font-bold text-[#E6C76B] hover:bg-[#C59B27]/15"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download Palm PDF</span>
                </button>
                <Link
                  to="/enquiry"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#C59B27] px-4 py-2.5 text-xs font-bold text-slate-950 hover:bg-[#E6C76B]"
                >
                  <span>Book Expert Palmistry Review</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="mt-10 flex flex-col items-center justify-center text-center py-12">
              <Hand className="h-12 w-12 text-[#C59B27]/70" />
              <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-300">
                Upload your Left and/or Right palm image, choose your observed line patterns, and
                click <strong>Generate Palm Analysis &amp; PDF Report</strong>.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
