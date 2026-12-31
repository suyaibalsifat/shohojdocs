"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  FileSearch,
  ShieldCheck,
  User,
  Lock,
  ArrowRight,
  ArrowLeft,
  Sparkles,
} from "lucide-react";

const DEMO_USERS = [
  {
    role: "ADMIN" as const,
    email: "admin@shohojdocs.org",
    pass: "ShohojAdmin26!",
    label: "Admin (Scam Radar & Audit)",
    desc: "Access /admin dashboard, review HIGH_RISK alerts, and reset demo data.",
  },
  {
    role: "CITIZEN" as const,
    email: "citizen@shohojdocs.org",
    pass: "CitizenDemo26!",
    label: "Citizen (Workspace)",
    desc: "Scan documents, toggle Bangla/EN summaries, and listen with voice readout.",
  },
];

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@shohojdocs.org");
  const [password, setPassword] = useState("ShohojAdmin26!");
  const [error, setError] = useState<string | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const match = DEMO_USERS.find(
      (u) => u.email === email.trim() && u.pass === password,
    );
    if (!match) {
      setError(
        "Invalid demo credentials. Use one of the quick-fill roles on the left.",
      );
      return;
    }
    if (typeof window !== "undefined") {
      localStorage.setItem(
        "shohojdocs_session",
        JSON.stringify({
          email: match.email,
          role: match.role,
          loggedInAt: Date.now(),
        }),
      );
    }
    router.push(match.role === "ADMIN" ? "/admin" : "/");
  };

  return (
    <div className="grid min-h-screen bg-[#F5F6F5] lg:grid-cols-2">
      {/* Left Brand Panel */}
      <div className="hidden flex-col justify-between bg-[#0F2A22] p-10 text-white lg:flex">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400 text-[#0F2A22]">
            <FileSearch className="h-5 w-5 stroke-[2.5]" />
          </div>
          <div>
            <p className="text-base font-semibold tracking-tight">ShohojDocs</p>
            <p className="text-xs text-emerald-300/80">
              SDG 10.2 · Document X-Ray
            </p>
          </div>
        </div>

        <div className="max-w-md space-y-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-emerald-300">
            <Sparkles className="h-3.5 w-3.5" />
            SEU CS Spark&apos;26 · Demo Access
          </span>
          <h1 className="text-3xl font-semibold leading-tight tracking-tight">
            Plain-Bangla clarity for every critical document.
          </h1>
          <p className="text-sm leading-relaxed text-white/70">
            Sign in with either demo role below to explore the Citizen Document
            X-Ray workspace or the Admin Scam-Radar &amp; Audit console.
          </p>

          <div className="space-y-2.5 pt-2">
            {DEMO_USERS.map((u) => (
              <button
                key={u.role}
                type="button"
                onClick={() => {
                  setEmail(u.email);
                  setPassword(u.pass);
                  setError(null);
                }}
                className="flex w-full items-start gap-3 rounded-xl border border-white/15 bg-white/5 p-3.5 text-left transition hover:bg-white/10"
              >
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-400/20 text-emerald-300">
                  {u.role === "ADMIN" ? (
                    <ShieldCheck className="h-4 w-4" />
                  ) : (
                    <User className="h-4 w-4" />
                  )}
                </div>
                <div>
                  <p className="text-xs font-semibold text-white">{u.label}</p>
                  <p className="mt-0.5 text-[11px] text-white/60">{u.desc}</p>
                  <p className="mt-1 font-mono text-[10px] text-emerald-300">
                    {u.email} / {u.pass}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        <p className="text-xs text-white/40">
          Client-side demo RBAC for hackathon evaluation · No real passwords
          stored.
        </p>
      </div>

      {/* Right Form Panel */}
      <div className="flex flex-col items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Workspace
          </Link>

          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            Sign in to ShohojDocs
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Choose a seeded demo account or enter credentials below.
          </p>

          {/* Mobile Quick-Fill Buttons */}
          <div className="mt-4 grid grid-cols-2 gap-2 lg:hidden">
            {DEMO_USERS.map((u) => (
              <button
                key={u.role}
                type="button"
                onClick={() => {
                  setEmail(u.email);
                  setPassword(u.pass);
                  setError(null);
                }}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                Use {u.role}
              </button>
            ))}
          </div>

          <form onSubmit={handleLogin} className="mt-5 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0F3D2E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F3D2E]/10"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0F3D2E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F3D2E]/10"
              />
            </div>

            {error && (
              <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F3D2E] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#14523E]"
            >
              <Lock className="h-4 w-4 text-emerald-300" />
              Continue to Dashboard
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
