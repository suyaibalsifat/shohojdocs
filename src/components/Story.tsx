import Link from "next/link";
import {
  UploadCloud,
  Sparkles,
  ShieldAlert,
  Volume2,
  ArrowRight,
  Check,
  FileText,
  Clock,
} from "lucide-react";

const PEOPLE = [
  [
    "ওষুধ কখন খাব?",
    "Elderly patients",
    "Receive hospital prescriptions written in English abbreviations and dosage shorthand.",
  ],
  [
    "শেষ তারিখ কবে?",
    "Small shop owners",
    "Receive municipal holding-tax or trade-license notices with strict surcharge deadlines.",
  ],
  [
    "টাকা পাঠাব?",
    "Job seekers & citizens",
    "Receive urgent SMS/letters demanding upfront mobile-banking fees before releasing loans.",
  ],
];

export default function Story() {
  return (
    <>
      <section id="problem" className="bg-[#0F2A22] text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold text-emerald-300">
            Who Faces This Problem · SDG 10 (Target 10.2)
          </span>
          <h2 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
            One unclear page can cost{" "}
            <span className="font-serif italic font-normal text-emerald-300">
              money, health, or a deadline.
            </span>
          </h2>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {PEOPLE.map(([q, who, what]) => (
              <article
                key={who}
                className="rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition hover:border-emerald-400/30 hover:bg-white/[0.07]"
              >
                <p className="text-3xl font-bold text-emerald-300">{q}</p>
                <h3 className="mt-6 text-lg font-semibold text-white">{who}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                  {what}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="capabilities"
        className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24"
      >
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
            How Processing Works
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Real document processing,{" "}
            <span className="font-serif italic font-normal text-emerald-700">
              text or photo.
            </span>
          </h2>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs">
            <div className="rounded-2xl border border-dashed border-emerald-300 bg-gradient-to-b from-emerald-50/70 to-white p-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0F2A22] text-emerald-300 shadow-xs">
                <UploadCloud className="h-6 w-6" />
              </div>
              <p className="mt-3 text-xs font-semibold text-slate-800">
                Paste text, upload a .txt file, or drop a photo
              </p>
              <p className="mt-1 text-[11px] text-slate-500">
                .txt files read locally · JPG, PNG, WEBP images up to 4 MB
              </p>
            </div>
            <h3 className="mt-5 text-lg font-bold text-slate-900">
              1. Input Validation
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              <code>.txt</code> files are parsed directly into editable text;
              photos are base64-encoded and checked for type and 4 MB size
              limits before leaving your browser.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs">
            <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-100 bg-[#F8FAFC] p-5">
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl border border-slate-200 bg-white p-2.5">
                  <p className="text-xs font-bold text-slate-900">POST</p>
                  <p className="text-[10px] text-slate-500">/api/analyze</p>
                </div>
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-2.5">
                  <p className="text-xs font-bold text-emerald-900">Gemini</p>
                  <p className="text-[10px] text-emerald-700">Vision + Text</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-2.5">
                  <p className="text-xs font-bold text-slate-900">Schema</p>
                  <p className="text-[10px] text-slate-500">Strict JSON</p>
                </div>
              </div>
              <div className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700">
                <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
                Translates jargon into plain Bangla + English
              </div>
            </div>
            <h3 className="mt-5 text-lg font-bold text-slate-900">
              2. Structured AI Extraction
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Server-side <code>/api/analyze</code> sends the text or photo to
              AI with a strict JSON schema for summaries, deadlines, key fields,
              and action steps.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs">
            <div className="space-y-2.5 rounded-2xl border border-slate-100 bg-[#F8FAFC] p-5">
              <div className="flex items-center justify-between rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-rose-900">
                  <ShieldAlert className="h-4 w-4 text-rose-600" />
                  Rule + AI Risk Highlighting
                </span>
                <span className="rounded-full bg-rose-600 px-2 py-0.5 text-[10px] font-bold text-white">
                  HIGH_RISK
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3.5 py-2.5">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-700">
                  <Clock className="h-3.5 w-3.5 text-amber-600" />
                  Deadlines &amp; Surcharge Alerts
                </span>
                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                  CAUTION
                </span>
              </div>
            </div>
            <h3 className="mt-5 text-lg font-bold text-slate-900">
              3. Risk Verdict &amp; Phrase Highlighting
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Combines AI risk classification with instant phrase highlighting
              for upfront fees, mobile-banking/OTP requests, and tight pressure
              deadlines.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs">
            <div className="space-y-2.5 rounded-2xl border border-slate-100 bg-[#F8FAFC] p-5">
              <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-800">
                  <FileText className="h-3.5 w-3.5 text-emerald-700" />
                  Saved to Your Scan History
                </span>
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-600 text-white">
                  <Check className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#0F3D2E] px-4 py-2 text-xs font-semibold text-white">
                <Volume2 className="h-3.5 w-3.5 text-emerald-300" />
                শুনুন · Web Speech Audio (bn-BD / en-US)
              </div>
            </div>
            <h3 className="mt-5 text-lg font-bold text-slate-900">
              4. Checklist, Voice &amp; History
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Every completed scan is saved in your history for quick recall,
              alongside interactive check cards and audio read-aloud.
            </p>
          </div>
        </div>

        <div className="mt-12 rounded-3xl border border-emerald-200/70 bg-gradient-to-br from-emerald-50 to-teal-50/80 p-8 sm:flex sm:items-center sm:justify-between">
          <div>
            <h3 className="text-2xl font-bold text-slate-900">
              Citizen Document Workspace
            </h3>
            <p className="mt-2 max-w-xl text-sm text-slate-700">
              Upload photos or <code>.txt</code> files, paste text, inspect
              extracted checks, and listen in Bangla or English.
            </p>
          </div>
          <Link
            href="/app"
            className="mt-5 inline-flex shrink-0 items-center gap-2 rounded-full bg-[#0F3D2E] px-6 py-3 text-xs font-semibold text-white transition hover:bg-[#16523E] sm:mt-0"
          >
            Open Workspace
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </>
  );
}
