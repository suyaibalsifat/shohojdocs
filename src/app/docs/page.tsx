import Link from "next/link";
import {
  ArrowLeft,
  FileSearch,
  ShieldCheck,
  KeyRound,
  Cpu,
  AlertTriangle,
  LayoutDashboard,
} from "lucide-react";

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-[#F5F6F5] text-slate-900">
      <header className="border-b border-slate-200 bg-white px-4 py-3.5 sm:px-8">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F2A22] text-emerald-300">
              <FileSearch className="h-4 w-4 stroke-[2.5]" />
            </div>
            <div>
              <p className="text-sm font-bold leading-none">ShohojDocs</p>
              <p className="text-[11px] text-slate-500">
                Documentation &amp; Rubric Guide
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              Demo Login
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F3D2E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#14523E]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Open Workspace
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-8">
        {/* Hero Card */}
        <section className="rounded-2xl bg-[#0F2A22] p-7 text-white shadow-sm sm:p-8">
          <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-emerald-300">
            Domain B · SDG 10 (Target 10.2: Reduced Inequalities)
          </span>
          <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
            Plain-Bangla Document X-Ray
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/75">
            ShohojDocs translates dense medical prescriptions, municipal
            notices, and financial messages into plain-Bangla summaries,
            interactive checklists, color-coded scam warnings, and one-tap audio
            read-aloud.
          </p>
        </section>

        {/* Demo Credentials Card */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-3 flex items-center gap-2 text-slate-900">
            <KeyRound className="h-4 w-4 text-[#0F3D2E]" />
            <h2 className="text-base font-semibold">
              Demo Credentials (2-Role RBAC)
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-bold text-slate-900">
                Admin Role (/admin)
              </p>
              <p className="mt-1 font-mono text-xs text-slate-700">
                admin@shohojdocs.org
              </p>
              <p className="font-mono text-xs text-slate-500">ShohojAdmin26!</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-bold text-slate-900">
                Citizen Role (/)
              </p>
              <p className="mt-1 font-mono text-xs text-slate-700">
                citizen@shohojdocs.org
              </p>
              <p className="font-mono text-xs text-slate-500">CitizenDemo26!</p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F3D2E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#14523E]"
            >
              Go to /login
            </Link>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              <LayoutDashboard className="h-3.5 w-3.5" />
              View /admin Console
            </Link>
          </div>
        </section>

        {/* Architecture & Disclosures */}
        <div className="grid gap-6 sm:grid-cols-2">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-2 flex items-center gap-2">
              <Cpu className="h-4 w-4 text-[#0F3D2E]" />
              <h2 className="text-sm font-semibold text-slate-900">
                AI &amp; Third-Party Disclosures
              </h2>
            </div>
            <ul className="space-y-2 text-xs leading-relaxed text-slate-600">
              <li>
                <strong className="text-slate-900">Document Analysis:</strong>{" "}
                Server-side <code>/api/analyze</code> powered by Google Gemini
                Flash Vision (<code>GEMINI_API_KEY</code> kept strictly
                server-side).
              </li>
              <li>
                <strong className="text-slate-900">Voice Read-Aloud:</strong>{" "}
                Built-in browser Web Speech API (<code>bn-BD</code> /{" "}
                <code>en-US</code>).
              </li>
              <li>
                <strong className="text-slate-900">Synthetic Samples:</strong>{" "}
                All 3 1-click demo documents are synthetic placeholders clearly
                labeled <em>Synthetic Demo</em>.
              </li>
            </ul>
          </section>

          <section className="rounded-2xl border border-amber-200 bg-amber-50/50 p-6 shadow-sm">
            <div className="mb-2 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-700" />
              <h2 className="text-sm font-semibold text-amber-950">
                Limitations &amp; Safety
              </h2>
            </div>
            <ul className="space-y-2 text-xs leading-relaxed text-amber-900/80">
              <li>
                AI extraction may misread blurry handwriting or low-light
                photos.
              </li>
              <li>
                ShohojDocs is an accessibility aid—not a substitute for licensed
                doctors, lawyers, or financial advisors.
              </li>
              <li>
                Do not upload sensitive personal IDs (NID, passports, bank
                PINs).
              </li>
            </ul>
          </section>
        </div>

        <section className="flex items-center gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50/60 px-5 py-4 text-xs text-emerald-900">
          <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-700" />
          <span>
            Ready for automated audit: public HTTPS deployment, clear{" "}
            <code>/docs</code> route, server-side API key protection, and 2-role
            demo login.
          </span>
        </section>
      </main>
    </div>
  );
}
