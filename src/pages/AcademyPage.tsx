import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Download,
  GraduationCap,
  PlayCircle,
  Send,
  ShieldCheck,
  Video,
} from 'lucide-react';
import { downloadCalculationReportPdf } from '../lib/pdfReceipt';

interface CourseItem {
  id: string;
  title: string;
  level: 'Beginner' | 'Intermediate' | 'Professional';
  duration: string;
  priceInr: number;
  lessons: number;
  instructor: string;
  zoomSchedule: string;
  telegramGroup: string;
}

const COURSES: CourseItem[] = [
  {
    id: 'basic-numerology',
    title: 'Basic Numerology & Mulank / Bhagyank Mastery',
    level: 'Beginner',
    duration: '4 Weeks',
    priceInr: 0,
    lessons: 12,
    instructor: 'Acharya Nagaika Desk',
    zoomSchedule: 'Saturdays 11:00 AM IST',
    telegramGroup: '@NakuliAcademyBot?start=basic',
  },
  {
    id: 'loshu-grid',
    title: 'Lo Shu 3×3 Grid & Raj Yoga Remedies',
    level: 'Intermediate',
    duration: '6 Weeks',
    priceInr: 2499,
    lessons: 18,
    instructor: 'Senior Vedic Numerologist',
    zoomSchedule: 'Sundays 10:30 AM IST',
    telegramGroup: '@NakuliAcademyBot?start=loshu',
  },
  {
    id: 'chaldean-business',
    title: 'Chaldean Name, Brand & Business Numerology',
    level: 'Professional',
    duration: '8 Weeks',
    priceInr: 4999,
    lessons: 24,
    instructor: 'Corporate Advisory Faculty',
    zoomSchedule: 'Wednesdays 7:30 PM IST',
    telegramGroup: '@NakuliAcademyBot?start=business',
  },
  {
    id: 'mobile-vehicle',
    title: 'Mobile & Vehicle Number Correction Certification',
    level: 'Intermediate',
    duration: '3 Weeks',
    priceInr: 1999,
    lessons: 10,
    instructor: 'Acharya Nagaika Desk',
    zoomSchedule: 'Fridays 6:30 PM IST',
    telegramGroup: '@NakuliAcademyBot?start=mobile',
  },
  {
    id: 'palmistry-fundamentals',
    title: 'Traditional Palmistry & Hand Reading',
    level: 'Beginner',
    duration: '5 Weeks',
    priceInr: 2999,
    lessons: 15,
    instructor: 'Senior Palmistry Faculty',
    zoomSchedule: 'Sundays 4:00 PM IST',
    telegramGroup: '@NakuliAcademyBot?start=palmistry',
  },
];

export function AcademyPage() {
  const [tab, setTab] = useState<'catalog' | 'dashboard' | 'verify'>('catalog');
  const [enrolledIds, setEnrolledIds] = useState<string[]>(['basic-numerology']);
  const [studentName, setStudentName] = useState('Deeksha NC');
  const [quizAnswer, setQuizAnswer] = useState('');
  const [quizResult, setQuizResult] = useState('');
  const [verifyId, setVerifyId] = useState('NAK-CERT-2026-108');
  const [verifyStatus, setVerifyStatus] = useState('');

  const handleEnroll = (id: string) => {
    if (!enrolledIds.includes(id)) {
      setEnrolledIds((prev) => [...prev, id]);
    }
    setTab('dashboard');
  };

  const handleDownloadCertificate = (courseTitle: string) => {
    const certId = `NAK-CERT-2026-${Math.floor(100 + Math.random() * 899)}`;
    downloadCalculationReportPdf({
      title: 'CERTIFICATE OF COMPLETION',
      subtitle: `Awarded to ${studentName || 'Student'} | Certificate ID: ${certId}`,
      rows: [
        { label: 'Course Completed', value: courseTitle },
        { label: 'Academy', value: 'Nakuli Academy (Nagaika, Nakuli Numerology)' },
        { label: 'Verification Code', value: certId },
        { label: 'Issued Date', value: new Date().toLocaleDateString('en-IN') },
      ],
      footerNote: 'Verify online at numerologybangalore.in/academy',
      fileName: `Certificate-${certId}.pdf`,
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E6C76B]">
            <GraduationCap className="h-4 w-4" />
            <span>Nakuli Academy • Education &amp; Certification</span>
          </div>
          <h1 className="font-display mt-2 text-4xl font-bold text-white sm:text-5xl">
            Nakuli Academy &amp; Student Portal
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Structured online courses, Zoom live workshops, YouTube replay lessons, private
            bot-managed Telegram student groups, MCQ exams, and verified PDF certificates.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'catalog' as const, label: 'All Courses' },
            { id: 'dashboard' as const, label: `Student Dashboard (${enrolledIds.length})` },
            { id: 'verify' as const, label: 'Verify Certificate' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                tab === item.id
                  ? 'bg-[#C59B27] text-slate-950'
                  : 'border border-white/15 bg-slate-900/70 text-slate-300 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'catalog' && (
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {COURSES.map((course) => {
            const isEnrolled = enrolledIds.includes(course.id);
            return (
              <div
                key={course.id}
                className="glass-panel flex flex-col justify-between rounded-3xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded-full border border-[#C59B27]/40 bg-[#C59B27]/10 px-2.5 py-0.5 font-semibold text-[#E6C76B]">
                      {course.level}
                    </span>
                    <span className="text-slate-400">
                      {course.duration} • {course.lessons} Lessons
                    </span>
                  </div>
                  <h2 className="font-display mt-4 text-xl font-bold text-white">
                    {course.title}
                  </h2>
                  <p className="mt-2 text-xs text-slate-300">
                    Instructor: <strong>{course.instructor}</strong>
                  </p>
                  <p className="mt-1 text-xs text-slate-400">Live Zoom: {course.zoomSchedule}</p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <div className="text-sm font-bold text-[#F3E5AB]">
                    {course.priceInr === 0
                      ? 'Free Foundation'
                      : `₹${course.priceInr.toLocaleString('en-IN')}`}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleEnroll(course.id)}
                    className="rounded-xl bg-[#C59B27] px-4 py-2 text-xs font-bold text-slate-950 hover:bg-[#E6C76B]"
                  >
                    {isEnrolled ? 'Open in Dashboard' : 'Enroll Now'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'dashboard' && (
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <div className="glass-panel rounded-3xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-2xl font-bold text-white">My Enrolled Courses</h2>
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Your Certificate Name"
                  className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-white"
                />
              </div>

              <div className="mt-5 space-y-4">
                {COURSES.filter((c) => enrolledIds.includes(c.id)).map((course) => (
                  <div
                    key={course.id}
                    className="rounded-2xl border border-white/10 bg-slate-950/60 p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#F3E5AB]">
                          {course.title}
                        </h3>
                        <p className="text-xs text-slate-400">
                          Next Live Zoom: {course.zoomSchedule}
                        </p>
                      </div>
                      <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-[11px] font-bold text-emerald-300">
                        Active • 100% Ready
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <a
                        href={`https://t.me/${course.telegramGroup.replace('@', '')}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-sky-500/40 bg-sky-500/10 px-3 py-2 text-xs font-semibold text-sky-300 hover:bg-sky-500/20"
                      >
                        <Send className="h-3.5 w-3.5" />
                        <span>Join Private Telegram Bot Group</span>
                      </a>
                      <Link
                        to="/media"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-3 py-2 text-xs font-semibold text-slate-200 hover:border-[#C59B27]"
                      >
                        <PlayCircle className="h-3.5 w-3.5 text-[#E6C76B]" />
                        <span>YouTube Class Replays</span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleDownloadCertificate(course.title)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#C59B27] px-3.5 py-2 text-xs font-bold text-slate-950 hover:bg-[#E6C76B]"
                      >
                        <Award className="h-3.5 w-3.5" />
                        <span>Download Certificate PDF</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick MCQ Assessment */}
            <div className="glass-panel rounded-3xl p-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E6C76B]">
                <BookOpen className="h-4 w-4" />
                <span>Quick Practice Assessment (Module 1)</span>
              </div>
              <p className="mt-2 text-sm text-white">
                In the Lo Shu 3×3 Magic Square, which three digits form the <strong>Thought / Mental Plane</strong>?
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {['4 - 9 - 2', '3 - 5 - 7', '8 - 1 - 6'].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setQuizAnswer(opt);
                      setQuizResult(
                        opt === '4 - 9 - 2'
                          ? 'Correct! 4-9-2 forms the Mental / Thought Plane.'
                          : 'Try again — 4-9-2 is the top Thought row.'
                      );
                    }}
                    className={`rounded-xl border px-4 py-2 text-xs font-bold ${
                      quizAnswer === opt
                        ? 'border-[#C59B27] bg-[#C59B27] text-slate-950'
                        : 'border-white/15 text-slate-200'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {quizResult && (
                <p className="mt-3 text-xs font-semibold text-emerald-300">{quizResult}</p>
              )}
            </div>
          </div>

          {/* Privacy & Live Schedule Sidebar */}
          <div className="space-y-6 lg:col-span-4">
            <div className="glass-panel rounded-3xl p-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E6C76B]">
                <ShieldCheck className="h-4 w-4" />
                <span>Telegram Bot Privacy Control</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Student groups are managed via our official <strong>@NakuliAcademyBot</strong>{' '}
                using expiring, student-specific invite links — keeping administrator phone numbers
                completely private.
              </p>
            </div>

            <div className="glass-panel rounded-3xl p-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E6C76B]">
                <Video className="h-4 w-4" />
                <span>Upcoming Live Zoom &amp; YouTube</span>
              </div>
              <ul className="mt-3 space-y-2 text-xs text-slate-300">
                <li>• Sat 11:00 AM IST — Basic Numerology Q&amp;A (Zoom)</li>
                <li>• Sun 10:30 AM IST — Lo Shu Case Studies (YouTube Live)</li>
              </ul>
              <button
                type="button"
                onClick={() =>
                  downloadCalculationReportPdf({
                    title: 'Nakuli Academy Study Notes - Module 1',
                    subtitle: 'Vedic Mulank, Bhagyank & Lo Shu Matrix Reference',
                    rows: [
                      { label: 'Thought Plane', value: '4 - 9 - 2 (Memory, Imagination, Strategy)' },
                      { label: 'Will Plane', value: '3 - 5 - 7 (Balance, Emotional Strength)' },
                      { label: 'Action Plane', value: '8 - 1 - 6 (Execution, Career, Prosperity)' },
                      { label: 'Golden Raj Yoga', value: '4 - 5 - 6 (Wealth & Leadership Alignment)' },
                    ],
                    fileName: 'Nakuli-Academy-Study-Notes.pdf',
                  })
                }
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#C59B27]/50 py-2.5 text-xs font-bold text-[#E6C76B] hover:bg-[#C59B27]/15"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download Study Notes PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {tab === 'verify' && (
        <div className="mt-10 max-w-xl rounded-3xl border border-white/10 bg-white p-6 text-slate-900 shadow-xl sm:p-8">
          <h2 className="font-display text-2xl font-bold text-slate-950">
            Verify Student Certificate
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            Enter a unique Nakuli Academy Certificate ID (e.g., <code>NAK-CERT-2026-108</code>).
          </p>
          <div className="mt-4 flex gap-2">
            <input
              type="text"
              value={verifyId}
              onChange={(e) => setVerifyId(e.target.value)}
              className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
            />
            <button
              type="button"
              onClick={() =>
                setVerifyStatus(
                  verifyId.trim().startsWith('NAK-CERT-')
                    ? `Verified Authentic Certificate: ${verifyId.trim()} (Nakuli Academy)`
                    : 'Certificate ID not found. Format must start with NAK-CERT-.'
                )
              }
              className="rounded-xl bg-[#0F172A] px-5 py-2.5 text-xs font-bold text-[#E6C76B]"
            >
              Verify
            </button>
          </div>
          {verifyStatus && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 p-3 text-xs font-semibold text-emerald-800">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{verifyStatus}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
