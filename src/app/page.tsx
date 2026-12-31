import Link from "next/link";
import {
  FileSearch,
  Sparkles,
  Volume2,
  ShieldAlert,
  ArrowRight,
  CheckCircle2,
  BookOpen,
  Lock,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Top Navbar */}
      <header className="sticky top-0 z-20 border-b border-slate-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F2A22] text-emerald-300">
              <FileSearch className="h-4 w-4 stroke-[2.5]" />
            </div>
            <span className="text-sm font-bold tracking-tight">ShohojDocs</span>
          </div>

          <nav className="hidden items-center gap-6 text-xs font-medium text-slate-600 sm:flex">
            <a href="#how-it-works" className="hover:text-slate-900">
              How it works
            </a>
            <Link href="/docs" className="hover:text-slate-900">
              Docs &amp; Rubric
            </Link>
            <Link href="/admin" className="hover:text-slate-900">
              Admin Radar
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              Demo Login
            </Link>
            <Link
              href="/app"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F3D2E] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#14523E]"
            >
              Open Workspace
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-16 text-center sm:px-6 sm:pt-20">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-medium text-emerald-800">
          <Sparkles className="h-3.5 w-3.5" />
          SDG 10.2 · Built for SEU CS Spark&apos;26
        </span>

        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl">
          Understand any critical document in{" "}
          <span className="text-[#0F3D2E]">plain Bangla</span> — in seconds.
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
          Hospital prescriptions, municipal notices, and bank loan letters
          turned into a 3-line Bangla summary, an interactive action checklist,
          a scam-risk alert, and one-tap voice read-aloud.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/app"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0F3D2E] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#14523E]"
          >
            Launch Document X-Ray
            <ArrowRight className="h-4 w-4 text-emerald-300" />
          </Link>
          <Link
            href="/docs"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            <BookOpen className="h-4 w-4" />
            View Docs &amp; Credentials
          </Link>
        </div>

        {/* Visual Split Preview Card */}
        <div className="mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-[#F5F6F5] p-6 text-left shadow-sm">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
              Before · Confusing Notice
            </p>
            <div className="mt-3 rounded-xl border border-slate-200 bg-white p-4 font-mono text-xs leading-relaxed text-slate-600">
              &quot;URGENT: Your SME loan of BDT 500,000 is pre-approved. Send
              BDT 4,500 processing fee via bKash to personal number 017XX-XXXXXX
              within 24 hours to avoid cancellation.&quot;
            </div>
          </div>

          <div className="rounded-2xl bg-[#0F2A22] p-6 text-left text-white shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-emerald-300">
                After · ShohojDocs X-Ray
              </p>
              <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/20 px-2.5 py-0.5 text-[10px] font-semibold text-rose-200">
                <ShieldAlert className="h-3 w-3" />
                HIGH_RISK
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-white/90">
              সতর্ক থাকুন! এটি একটি প্রতারণার ফাঁদ হতে পারে। কোনো বৈধ ব্যাংক
              অগ্রিম বিকাশে ব্যক্তিগত নম্বরে টাকা চায় না।
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs text-emerald-300">
              <Volume2 className="h-3.5 w-3.5" />
              শুনুন (Bangla Voice Read-Aloud)
            </div>
          </div>
        </div>
      </section>

      {/* 3-Column Feature Grid */}
      <section
        id="how-it-works"
        className="border-t border-slate-100 bg-[#F5F6F5] py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center text-2xl font-bold tracking-tight text-slate-900">
            How ShohojDocs Works
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-[#0F3D2E]">
                <FileSearch className="h-4 w-4" />
              </div>
              <h3 className="mt-4 text-sm font-semibold text-slate-900">
                1. Upload or Pick a Sample
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Snap a photo of any prescription, legal notice, or bank SMS — or
                test instantly with 3 synthetic demo documents.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 text-rose-700">
                <ShieldAlert className="h-4 w-4" />
              </div>
              <h3 className="mt-4 text-sm font-semibold text-slate-900">
                2. AI Scam Radar &amp; Checklist
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Gemini Vision extracts deadlines, fees, and red flags into a
                structured plain-Bangla summary and interactive checklist.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <Volume2 className="h-4 w-4" />
              </div>
              <h3 className="mt-4 text-sm font-semibold text-slate-900">
                3. Listen in Plain Bangla
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                One tap reads the summary and risk warning aloud via the browser
                Web Speech API — designed for elderly and low-literacy users.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 text-xs text-slate-500 sm:px-6">
          <div className="flex items-center gap-2">
            <Lock className="h-3.5 w-3.5 text-[#0F3D2E]" />
            <span>ShohojDocs · Server-side AI · Zero personal data stored</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/app" className="hover:text-slate-900">
              Workspace
            </Link>
            <Link href="/login" className="hover:text-slate-900">
              Login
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
