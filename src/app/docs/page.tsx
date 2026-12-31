import Link from "next/link";
import {
  ArrowLeft,
  FileSearch,
  KeyRound,
  Cpu,
  AlertTriangle,
  LayoutDashboard,
  Terminal,
} from "lucide-react";

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-[#F5F6F5] text-slate-900">
      <header className="border-b border-slate-200 bg-white px-4 py-3.5 sm:px-8">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F2A22] text-emerald-300">
              <FileSearch className="h-4 w-4 stroke-[2.5]" />
            </div>
            <div>
              <p className="text-sm font-bold leading-none">ShohojDocs</p>
              <p className="text-[11px] text-slate-500">
                Documentation &amp; Rubric Guide
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              Demo Login
            </Link>
            <Link
              href="/app"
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
            Domain B · SDG 10: Reduced Inequalities (UN Target 10.2)
          </span>
          <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
            Plain-Bangla Document X-Ray
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/75">
            <strong>Problem &amp; Intended Users:</strong> Elderly citizens,
            small shop owners, patients, and job seekers in Bangladesh face
            exclusion when critical prescriptions, tax notices, and loan
            messages are written in dense English or legal jargon. ShohojDocs
            advances Target 10.2 (social and economic inclusion) by decoding
            photos or text into plain Bangla and English, highlighting warning
            signs, providing an action checklist, and reading results aloud.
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
                Citizen Role (/app)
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
                Third-Party &amp; AI Disclosures
              </h2>
            </div>
            <ul className="space-y-2 text-xs leading-relaxed text-slate-600">
              <li>
                <strong className="text-slate-900">Libraries:</strong>{" "}
                <code>next@16.5.3</code>, <code>react@19.3.1</code>,{" "}
                <code>tailwindcss@4.3.3</code>, <code>lucide-react@1.97.0</code>
                , <code>@google/genai@^3.12.0</code>.
              </li>
              <li>
                <strong className="text-slate-900">
                  Runtime AI &amp; Audio:
                </strong>{" "}
                Server-side <code>/api/analyze</code> using Google Gemini (
                <code>gemini-3.5-flash-lite</code>, key kept strictly
                server-side) and browser Web Speech API (<code>bn-BD</code> /{" "}
                <code>en-US</code>).
              </li>
              <li>
                <strong className="text-slate-900">
                  AI Coding Tools &amp; Team Work:
                </strong>{" "}
                Generative AI coding assistants were used to help draft UI
                boilerplate, TypeScript types, and code reviews; our team
                designed the SDG 10.2 workflow, Bangla/English prompt schema,
                HMAC session protection, scam-phrase highlighter, synthetic test
                cases, and end-to-end verification.
              </li>
              <li>
                <strong className="text-slate-900">Synthetic Data:</strong> All
                3 demo documents and the <code>/admin</code> table are synthetic
                placeholders clearly labeled <em>Synthetic Demo</em>.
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
                AI extraction may misread blurry handwriting, low-light photos,
                or miss novel scam formats.
              </li>
              <li>
                ShohojDocs is an accessibility aid—not medical, legal, or
                financial advice, and has not yet been tested with live field
                users.
              </li>
              <li>
                Live scans are sent to Google Gemini for analysis and are not
                persisted in a database. Do not upload real NIDs, passports, or
                bank PINs.
              </li>
              <li>
                Rate limits are enforced in-memory per server instance, and{" "}
                <code>bn-BD</code> audio relies on device browser voices.
              </li>
            </ul>
          </section>
        </div>

        {/* Setup & Verification */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-2 flex items-center gap-2">
            <Terminal className="h-4 w-4 text-[#0F3D2E]" />
            <h2 className="text-sm font-semibold text-slate-900">
              Setup &amp; Repeatable Verification
            </h2>
          </div>
          <p className="text-xs leading-relaxed text-slate-600">
            Requires Node.js 22.18+ and <code>GEMINI_API_KEY</code> +{" "}
            <code>AUTH_SECRET</code> in <code>.env.local</code>. Run{" "}
            <code>npm ci</code>, <code>npm test</code> (executes{" "}
            <code>tests/guard.test.ts</code> for HMAC session verification,
            rate-limiting, and scam-phrase splitting), <code>npm run lint</code>
            , and <code>npm run build &amp;&amp; npm start</code>.
          </p>
        </section>
      </main>
    </div>
  );
}
