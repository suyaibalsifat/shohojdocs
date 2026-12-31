"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FileSearch,
  Sparkles,
  Volume2,
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  BookOpen,
  Lock,
  ScanLine,
  Languages,
  Activity,
  ChevronRight,
  Zap,
  Globe2,
} from "lucide-react";

const HERO_DEMOS = [
  {
    id: "scam",
    tab: "Loan Scam SMS",
    badge: "HIGH_RISK",
    badgeLabel: "Scam Risk Detected",
    badgeClass: "bg-rose-500/20 text-rose-200 border-rose-400/30",
    score: 94,
    scoreColor: "bg-rose-500",
    raw: "URGENT: Your SME loan of BDT 500,000 is pre-approved. Send BDT 4,500 processing fee via bKash to personal number 017XX-XXXXXX within 24 hours to avoid cancellation.",
    bangla:
      "সতর্ক থাকুন! এটি একটি প্রতারণার ফাঁদ। কোনো বৈধ ব্যাংক অগ্রিম বিকাশে ব্যক্তিগত নম্বরে টাকা চায় না। কোনো টাকা পাঠাবেন না।",
    fields: [
      { k: "Requested Fee", v: "৳4,500 (Upfront)" },
      { k: "Channel", v: "Personal bKash" },
      { k: "Deadline", v: "24 Hours" },
    ],
  },
  {
    id: "rx",
    tab: "Hospital Prescription",
    badge: "SAFE",
    badgeLabel: "Verified Routine",
    badgeClass: "bg-emerald-500/20 text-emerald-200 border-emerald-400/30",
    score: 8,
    scoreColor: "bg-emerald-400",
    raw: "Tab. Cefixime 200mg — 1+0+1 x 7 days (PC). Tab. Paracetamol 500mg — 1+1+1 x 3 days (SOS for fever >100°F). Review with CBC report after 7 days.",
    bangla:
      "সেফিক্সিম ২০০মিগ্রা সকালে ও রাতে খাবারের পর ৭ দিন খাবেন। জ্বর ১০০° এর বেশি হলে প্যারাসিটামল খাবেন। ৭ দিন পর রক্তের রিপোর্ট নিয়ে দেখাবেন।",
    fields: [
      { k: "Antibiotic", v: "7 Days (After Meal)" },
      { k: "Fever Med", v: "Only if >100°F" },
      { k: "Follow-Up", v: "After 7 Days" },
    ],
  },
  {
    id: "tax",
    tab: "Municipal Notice",
    badge: "CAUTION",
    badgeLabel: "Action Required",
    badgeClass: "bg-amber-500/20 text-amber-200 border-amber-400/30",
    score: 48,
    scoreColor: "bg-amber-400",
    raw: "Holding Tax Assessment Notice FY 2026-27: Outstanding municipal dues of BDT 8,200 must be settled at Zone-4 Office before 31 January 2027 to avoid a 15% surcharge.",
    bangla:
      "আপনার হোল্ডিং ট্যাক্স ৮,২০০ টাকা বকেয়া আছে। ১৫% জরিমানা এড়াতে ৩১ জানুয়ারি ২০২৭-এর মধ্যে জোন-৪ অফিসে পরিশোধ করুন।",
    fields: [
      { k: "Amount Due", v: "৳8,200" },
      { k: "Penalty", v: "15% Surcharge" },
      { k: "Deadline", v: "31 Jan 2027" },
    ],
  },
];

export default function LandingPage() {
  const [activeId, setActiveId] = useState("scam");
  const active = HERO_DEMOS.find((d) => d.id === activeId) ?? HERO_DEMOS[0];

  return (
    <div className="min-h-screen bg-[#FAFBFA] text-slate-900 selection:bg-[#0F3D2E] selection:text-white">
      {/* Sticky Glass Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F2A22] text-emerald-300 shadow-sm">
              <FileSearch className="h-4 w-4 stroke-[2.5]" />
            </div>
            <div className="leading-tight">
              <span className="block text-sm font-bold tracking-tight text-slate-900">
                ShohojDocs
              </span>
              <span className="block text-[10px] font-medium text-slate-500">
                Document X-Ray
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 text-xs font-medium text-slate-600 md:flex">
            <a href="#preview" className="transition hover:text-[#0F3D2E]">
              Live Preview
            </a>
            <a href="#capabilities" className="transition hover:text-[#0F3D2E]">
              Capabilities
            </a>
            <Link href="/admin" className="transition hover:text-[#0F3D2E]">
              Scam Radar
            </Link>
            <Link href="/docs" className="transition hover:text-[#0F3D2E]">
              Docs &amp; Rubric
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
            >
              Demo Login
            </Link>
            <Link
              href="/app"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2A22] px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#174034]"
            >
              Launch App
              <ArrowRight className="h-3.5 w-3.5 text-emerald-300" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section with Interactive Live X-Ray Simulator */}
      <section id="preview" className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(ellipse_at_top,_rgba(16,185,129,0.12),_transparent_65%)]" />

        <div className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50/80 px-3.5 py-1 text-[11px] font-semibold text-emerald-900 shadow-sm">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-600" />
              SEU CS Spark&apos;26 · Domain B · SDG 10.2
            </div>

            <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 sm:text-6xl">
              Every confusing document,{" "}
              <span className="bg-gradient-to-r from-[#0F2A22] via-emerald-700 to-teal-600 bg-clip-text text-transparent">
                decoded in plain Bangla.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Upload a photo of a hospital prescription, municipal notice, or
              suspicious loan SMS. ShohojDocs runs an instant AI X-Ray to
              extract deadlines, flag scams, and read the truth aloud in Bangla.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/app"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F2A22] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-emerald-950/15 transition hover:-translate-y-0.5 hover:bg-[#163D32]"
              >
                <Sparkles className="h-4 w-4 text-emerald-300" />
                Open Document X-Ray
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/docs"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
              >
                <BookOpen className="h-4 w-4 text-slate-500" />
                Docs &amp; Demo Credentials
              </Link>
            </div>
          </div>

          {/* Interactive Browser Frame Showcase */}
          <div className="mx-auto mt-14 max-w-5xl overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xl shadow-slate-900/10">
            {/* Mock Browser Chrome + Sample Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/90 px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-2 hidden rounded-md bg-white px-2.5 py-0.5 font-mono text-[10px] text-slate-400 ring-1 ring-slate-200 sm:inline">
                  shohojdocs.vercel.app/app
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/60 p-1">
                {HERO_DEMOS.map((demo) => {
                  const isActive = demo.id === active.id;
                  return (
                    <button
                      key={demo.id}
                      type="button"
                      onClick={() => setActiveId(demo.id)}
                      className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                        isActive
                          ? "bg-white text-slate-900 shadow-sm"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {demo.tab}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Split Content */}
            <div className="grid md:grid-cols-2">
              {/* Left: Raw Document Sheet */}
              <div className="border-b border-slate-200 bg-[#ECEEEB] p-6 md:border-b-0 md:border-r">
                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2.5">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      <ScanLine className="h-3.5 w-3.5 text-[#0F3D2E]" />
                      Original Source Text
                    </span>
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-500">
                      Synthetic Demo
                    </span>
                  </div>
                  <p className="font-mono text-xs leading-7 text-slate-700">
                    {active.raw}
                  </p>
                </div>
              </div>

              {/* Right: Live X-Ray Output */}
              <div className="bg-[#0F2A22] p-6 text-white">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-emerald-300/90">
                    AI Plain-Bangla X-Ray
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${active.badgeClass}`}
                  >
                    {active.badge === "HIGH_RISK" ? (
                      <ShieldAlert className="h-3 w-3" />
                    ) : active.badge === "SAFE" ? (
                      <ShieldCheck className="h-3 w-3" />
                    ) : (
                      <AlertTriangle className="h-3 w-3" />
                    )}
                    {active.badgeLabel}
                  </span>
                </div>

                {/* Risk Meter */}
                <div className="mt-4">
                  <div className="mb-1 flex items-center justify-between text-[11px]">
                    <span className="text-white/60">Risk Signal Score</span>
                    <span className="font-mono font-semibold text-white">
                      {active.score}/100
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${active.scoreColor}`}
                      style={{ width: `${active.score}%` }}
                    />
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-white/95">
                  {active.bangla}
                </p>

                <div className="mt-4 grid grid-cols-3 gap-2">
                  {active.fields.map((f) => (
                    <div
                      key={f.k}
                      className="rounded-lg border border-white/10 bg-white/5 p-2.5"
                    >
                      <p className="text-[9px] font-medium uppercase tracking-wide text-white/45">
                        {f.k}
                      </p>
                      <p className="mt-0.5 text-[11px] font-semibold text-white">
                        {f.v}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-emerald-300">
                    <Volume2 className="h-3.5 w-3.5" />
                    শুনুন · bn-BD Voice Ready
                  </span>
                  <Link
                    href="/app"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-emerald-300"
                  >
                    Try full workspace
                    <ChevronRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Capabilities Grid */}
      <section
        id="capabilities"
        className="border-t border-slate-200/80 bg-white py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0F3D2E]">
              Platform Architecture
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              Built like a production SaaS, designed for accessibility.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {/* Bento 1 (Wide) */}
            <div className="rounded-2xl border border-slate-200 bg-[#F5F6F5] p-6 md:col-span-2">
              <div className="flex items-center justify-between">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F2A22] text-emerald-300">
                  <Zap className="h-4 w-4" />
                </span>
                <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold text-slate-600 ring-1 ring-slate-200">
                  Gemini Flash Vision
                </span>
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900">
                Strict JSON Document Extraction
              </h3>
              <p className="mt-1.5 max-w-lg text-xs leading-relaxed text-slate-600">
                Server-side <code>/api/analyze</code> transforms messy photos or
                raw English notices into guaranteed structured fields:
                deadlines, amounts, dosage rules, and action checklists.
              </p>
              <div className="mt-5 grid grid-cols-3 gap-2">
                <div className="rounded-xl bg-white p-3 ring-1 ring-slate-200/80">
                  <p className="text-[10px] text-slate-400">API Key</p>
                  <p className="mt-0.5 text-xs font-bold text-emerald-700">
                    Server-Only
                  </p>
                </div>
                <div className="rounded-xl bg-white p-3 ring-1 ring-slate-200/80">
                  <p className="text-[10px] text-slate-400">Latency</p>
                  <p className="mt-0.5 text-xs font-bold text-slate-900">
                    Instant Demos
                  </p>
                </div>
                <div className="rounded-xl bg-white p-3 ring-1 ring-slate-200/80">
                  <p className="text-[10px] text-slate-400">Languages</p>
                  <p className="mt-0.5 text-xs font-bold text-slate-900">
                    বাংলা + EN
                  </p>
                </div>
              </div>
            </div>

            {/* Bento 2 */}
            <div className="rounded-2xl border border-slate-200 bg-[#0F2A22] p-6 text-white">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400/20 text-emerald-300">
                <Volume2 className="h-4 w-4" />
              </span>
              <h3 className="mt-4 text-base font-bold">
                Zero-Cost Bangla Audio
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-white/70">
                Native browser Web Speech API (<code>bn-BD</code>) reads the
                summary and risk warning aloud for elderly and low-literacy
                citizens.
              </p>
              <div className="mt-6 flex items-center gap-1.5">
                {[40, 75, 55, 95, 65, 85, 45, 70, 35].map((h, i) => (
                  <div
                    key={i}
                    className="w-1.5 rounded-full bg-emerald-400/80"
                    style={{ height: `${h * 0.36}px` }}
                  />
                ))}
              </div>
            </div>

            {/* Bento 3 */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 text-rose-700">
                <ShieldAlert className="h-4 w-4" />
              </span>
              <h3 className="mt-4 text-sm font-bold text-slate-900">
                Advance-Fee Scam Radar
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Flags personal bKash fee demands, fake loan approvals, and
                urgent coercion tactics before citizens lose money.
              </p>
            </div>

            {/* Bento 4 */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <Activity className="h-4 w-4" />
              </span>
              <h3 className="mt-4 text-sm font-bold text-slate-900">
                2-Role RBAC &amp; Admin Audit
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Dedicated <code>/login</code> and <code>/admin</code> console
                with flagged risk metrics and one-click Reset Demo Data.
              </p>
            </div>

            {/* Bento 5 */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <Globe2 className="h-4 w-4" />
              </span>
              <h3 className="mt-4 text-sm font-bold text-slate-900">
                SDG 10.2 Inclusion First
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Breaks down language and jargon barriers in healthcare, civic
                services, and banking across Bangladesh.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final Dark CTA Band */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#0F2A22] p-8 text-white shadow-lg sm:flex-row sm:items-center sm:p-12">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300">
              <Languages className="h-3.5 w-3.5" />
              Ready to test with 3 synthetic samples
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              See ShohojDocs in action right now.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/app"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-sm font-bold text-[#0A1F18] transition hover:bg-emerald-300"
            >
              Open Workspace
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10"
            >
              Admin Console
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 text-xs text-slate-500 sm:px-6">
          <div className="flex items-center gap-2">
            <Lock className="h-3.5 w-3.5 text-[#0F3D2E]" />
            <span>
              ShohojDocs · Accessibility Aid · Zero Personal Data Stored
            </span>
          </div>
          <div className="flex items-center gap-5 font-medium">
            <Link href="/app" className="hover:text-slate-900">
              Workspace
            </Link>
            <Link href="/admin" className="hover:text-slate-900">
              Admin
            </Link>
            <Link href="/docs" className="hover:text-slate-900">
              Docs
            </Link>
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
          </div>
        </div>
      </footer>
    </div>
  );
}
