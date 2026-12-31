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
  ChevronRight,
  Check,
  Clock,
} from "lucide-react";

import Story from "@/components/Story";

const HERO_DEMOS = [
  {
    id: "scam",
    tab: "Loan Scam SMS",
    badge: "HIGH_RISK",
    badgeLabel: "High Scam Risk",
    badgeClass: "bg-rose-50 text-rose-800 border-rose-200",
    raw: "URGENT: Your SME loan of BDT 500,000 is pre-approved. Send BDT 4,500 processing fee via bKash to personal number 017XX-XXXXXX within 24 hours to avoid cancellation.",
    bangla:
      "সতর্ক থাকুন! এটি একটি প্রতারণার ফাঁদ। কোনো বৈধ ব্যাংক অগ্রিম বিকাশে ব্যক্তিগত নম্বরে টাকা চায় না। কোনো টাকা পাঠাবেন না।",
    fields: [
      { k: "Requested Fee", v: "৳4,500 (Upfront)" },
      { k: "Channel", v: "Personal bKash" },
      { k: "Deadline", v: "24 Hours" },
    ],
    checks: [
      { title: "Upfront fee via personal bKash", warn: true },
      { title: "24-hour artificial pressure tactic", warn: true },
    ],
  },
  {
    id: "rx",
    tab: "Hospital Prescription",
    badge: "SAFE",
    badgeLabel: "No Warning Signs",
    badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-200",
    raw: "Tab. Cefixime 200mg — 1+0+1 x 7 days (PC). Tab. Paracetamol 500mg — 1+1+1 x 3 days (SOS for fever >100°F). Review with CBC report after 7 days.",
    bangla:
      "সেফিক্সিম ২০০মিগ্রা সকালে ও রাতে খাবারের পর ৭ দিন খাবেন। জ্বর ১০০° এর বেশি হলে প্যারাসিটামল খাবেন। ৭ দিন পর রক্তের রিপোর্ট নিয়ে দেখাবেন।",
    fields: [
      { k: "Antibiotic", v: "7 Days (After Meal)" },
      { k: "Fever Med", v: "Only if >100°F" },
      { k: "Follow-Up", v: "After 7 Days" },
    ],
    checks: [
      { title: "Clear dosage: morning & night after meal", warn: false },
      { title: "Follow-up scheduled with CBC report", warn: false },
    ],
  },
  {
    id: "tax",
    tab: "Municipal Notice",
    badge: "CAUTION",
    badgeLabel: "Needs Caution",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
    raw: "Holding Tax Assessment Notice FY 2026-27: Outstanding municipal dues of BDT 8,200 must be settled at Zone-4 Office before 31 January 2027 to avoid a 15% surcharge.",
    bangla:
      "আপনার হোল্ডিং ট্যাক্স ৮,২০০ টাকা বকেয়া আছে। ১৫% জরিমানা এড়াতে ৩১ জানুয়ারি ২০২৭-এর মধ্যে জোন-৪ অফিসে পরিশোধ করুন।",
    fields: [
      { k: "Amount Due", v: "৳8,200" },
      { k: "Penalty", v: "15% Surcharge" },
      { k: "Deadline", v: "31 Jan 2027" },
    ],
    checks: [
      { title: "15% surcharge if unpaid after 31 Jan", warn: true },
      { title: "Pay directly at Zone-4 official counter", warn: false },
    ],
  },
];

export default function LandingPage() {
  const [activeId, setActiveId] = useState("scam");
  const active = HERO_DEMOS.find((d) => d.id === activeId) ?? HERO_DEMOS[0];

  return (
    <div className="min-h-screen bg-[#FAFBFA] text-slate-900 selection:bg-[#0F3D2E] selection:text-white">
      {/* Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/85 backdrop-blur-md">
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
                Plain-Bangla Document X-Ray
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 text-xs font-medium text-slate-600 md:flex">
            <a href="#preview" className="transition hover:text-[#0F3D2E]">
              Workspace Preview
            </a>
            <a href="#capabilities" className="transition hover:text-[#0F3D2E]">
              How Processing Works
            </a>
            <Link href="/docs" className="transition hover:text-[#0F3D2E]">
              Documentation
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
            >
              Login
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

      {/* Hero Section */}
      <section id="preview" className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[540px] bg-[radial-gradient(ellipse_at_top,_rgba(16,185,129,0.12),_transparent_65%)]" />

        <div className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-18">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50/90 px-3.5 py-1 text-[11px] font-semibold text-emerald-900">
              SDG 10 · Target 10.2 · Document Accessibility
            </div>

            <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 sm:text-6xl">
              Every confusing document,{" "}
              <span className="font-serif italic font-normal text-[#0F513B]">
                decoded in plain Bangla.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Paste text, upload a <code>.txt</code> file, or upload a photo of
              a prescription, tax notice, or loan message. ShohojDocs extracts
              deadlines, flags warning signs, and reads the summary aloud.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/app"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F2A22] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-950/15 transition hover:-translate-y-0.5 hover:bg-[#163D32]"
              >
                <Sparkles className="h-4 w-4 text-emerald-300" />
                Open Document Workspace
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/docs"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 shadow-xs transition hover:bg-slate-50"
              >
                <BookOpen className="h-4 w-4 text-slate-500" />
                Documentation
              </Link>
            </div>
          </div>

          {/* Interactive Sample Preview */}
          <div className="mx-auto mt-14 max-w-5xl overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-2xl shadow-slate-900/10">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-[#F8FAFC] px-5 py-3">
              <span className="text-xs font-semibold text-slate-600">
                Sample Output Preview (Synthetic Inputs)
              </span>

              <div className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-200/60 p-1">
                {HERO_DEMOS.map((demo) => {
                  const isActive = demo.id === active.id;
                  return (
                    <button
                      key={demo.id}
                      type="button"
                      onClick={() => setActiveId(demo.id)}
                      className={`rounded-lg px-3 py-1 text-[11px] font-semibold transition ${
                        isActive
                          ? "bg-white text-slate-900 shadow-xs"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {demo.tab}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid md:grid-cols-[1.05fr_0.95fr]">
              <div className="border-b border-slate-200 bg-[#F1F3F2] p-5 sm:p-6 md:border-b-0 md:border-r">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                  <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2.5">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      <ScanLine className="h-3.5 w-3.5 text-[#0F3D2E]" />
                      Input Document
                    </span>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500">
                      Sample
                    </span>
                  </div>
                  <p className="font-mono text-xs leading-7 text-slate-700">
                    {active.raw}
                  </p>
                  <div className="mt-4 grid grid-cols-3 gap-2 border-t border-slate-100 pt-3">
                    {active.fields.map((f) => (
                      <div key={f.k} className="rounded-lg bg-slate-50 p-2">
                        <p className="text-[9px] font-medium uppercase tracking-wide text-slate-400">
                          {f.k}
                        </p>
                        <p className="mt-0.5 text-[11px] font-semibold text-slate-800">
                          {f.v}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-white p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-900">
                    Plain-Bangla Output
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

                <div className="mt-4 rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-3.5">
                  <p className="text-xs leading-relaxed text-slate-800 sm:text-sm">
                    {active.bangla}
                  </p>
                </div>

                <div className="mt-3 space-y-2">
                  {active.checks.map((c) => (
                    <div
                      key={c.title}
                      className="flex items-center justify-between rounded-xl border border-slate-200/90 bg-white px-3 py-2 text-xs"
                    >
                      <span className="inline-flex items-center gap-2 font-medium text-slate-800">
                        {c.warn ? (
                          <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
                        ) : (
                          <Clock className="h-3.5 w-3.5 text-blue-600" />
                        )}
                        {c.title}
                      </span>
                      <span className="flex h-5 w-5 items-center justify-center rounded bg-emerald-50 text-emerald-700">
                        <Check className="h-3 w-3" />
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between pt-1">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F3D2E] px-3 py-1.5 text-[11px] font-semibold text-white">
                    <Volume2 className="h-3.5 w-3.5 text-emerald-300" />
                    শুনুন · Bangla Voice Readout
                  </span>
                  <Link
                    href="/app"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F3D2E] hover:underline"
                  >
                    Try in Workspace
                    <ChevronRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Story />

      {/* Final CTA */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#0F2A22] p-8 text-white shadow-lg sm:flex-row sm:items-center sm:p-12">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300">
              <Languages className="h-3.5 w-3.5" />
              Supports pasted text, .txt files &amp; JPG/PNG/WEBP photos
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              Analyze a document now.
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
              href="/docs"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10"
            >
              Documentation
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white py-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 text-xs text-slate-500 sm:px-6">
          <div className="flex items-center gap-2">
            <Lock className="h-3.5 w-3.5 text-[#0F3D2E]" />
            <span>
              ShohojDocs · Accessibility Aid · Not medical, legal, or financial
              advice
            </span>
          </div>
          <div className="flex items-center gap-5 font-medium">
            <Link href="/app" className="hover:text-slate-900">
              Workspace
            </Link>
            <Link href="/docs" className="hover:text-slate-900">
              Docs
            </Link>
            <Link href="/login" className="hover:text-slate-900">
              Login
            </Link>
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
          </div>
        </div>
      </footer>
    </div>
  );
}
