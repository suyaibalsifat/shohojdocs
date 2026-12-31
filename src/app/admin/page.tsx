"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  FileSearch,
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  RotateCcw,
  ArrowLeft,
  Activity,
  BookOpen,
  LogOut,
} from "lucide-react";
import { SAMPLE_DOCS } from "@/lib/samples";

export default function AdminPage() {
  const [role, setRole] = useState<string>("ADMIN");
  const [docs, setDocs] = useState(SAMPLE_DOCS);
  const [resetMsg, setResetMsg] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("shohojdocs_session");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.role) setRole(parsed.role);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleResetDemo = () => {
    setDocs(SAMPLE_DOCS);
    if (typeof window !== "undefined") {
      localStorage.removeItem("shohojdocs_checks");
    }
    setResetMsg("Demo dataset reset to 3 clean synthetic baseline documents.");
    setTimeout(() => setResetMsg(null), 3500);
  };

  const highRiskCount = docs.filter((d) => d.riskLevel === "HIGH_RISK").length;
  const cautionCount = docs.filter((d) => d.riskLevel === "CAUTION").length;
  const safeCount = docs.filter((d) => d.riskLevel === "SAFE").length;

  return (
    <div className="min-h-screen bg-[#F5F6F5] text-slate-900">
      {/* Top Bar */}
      <header className="border-b border-slate-200 bg-white px-4 py-3.5 sm:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F2A22] text-emerald-300">
              <FileSearch className="h-4 w-4 stroke-[2.5]" />
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-tight sm:text-base">
                ShohojDocs Admin Console
              </h1>
              <p className="text-[11px] text-slate-500">
                Scam-Radar &amp; Document Audit Overview · Role: {role}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Workspace
            </Link>
            <Link
              href="/docs"
              className="hidden items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 sm:inline-flex"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Docs
            </Link>
            <button
              type="button"
              onClick={handleResetDemo}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F3D2E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#14523E]"
            >
              <RotateCcw className="h-3.5 w-3.5 text-emerald-300" />
              Reset Demo Data
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-8">
        {resetMsg && (
          <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800">
            {resetMsg}
          </div>
        )}

        {/* KPI Cards */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-medium text-slate-500">
                Total Audited Docs
              </span>
              <Activity className="h-4 w-4 text-[#0F3D2E]" />
            </div>
            <p className="mt-2 text-2xl font-bold text-slate-900">
              {docs.length}
            </p>
            <p className="mt-1 text-[11px] text-slate-500">
              Synthetic demo baseline
            </p>
          </div>

          <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-rose-700">
                High Scam Risk
              </span>
              <ShieldAlert className="h-4 w-4 text-rose-600" />
            </div>
            <p className="mt-2 text-2xl font-bold text-rose-900">
              {highRiskCount}
            </p>
            <p className="mt-1 text-[11px] text-rose-700/80">
              Advance-fee patterns flagged
            </p>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-amber-800">
                Needs Caution
              </span>
              <AlertTriangle className="h-4 w-4 text-amber-600" />
            </div>
            <p className="mt-2 text-2xl font-bold text-amber-900">
              {cautionCount}
            </p>
            <p className="mt-1 text-[11px] text-amber-800/80">
              Strict deadlines / surcharges
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-emerald-800">
                Verified Safe
              </span>
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="mt-2 text-2xl font-bold text-emerald-900">
              {safeCount}
            </p>
            <p className="mt-1 text-[11px] text-emerald-800/80">
              Clear routine instructions
            </p>
          </div>
        </div>

        {/* Flagged Audit Log Table */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                Document Audit &amp; Scam-Radar Log
              </h2>
              <p className="text-xs text-slate-500">
                Anonymized summary of scanned document classifications.
              </p>
            </div>
            <Link
              href="/login"
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900"
            >
              <LogOut className="h-3.5 w-3.5" />
              Switch Role
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-6 py-3 font-semibold">Document</th>
                  <th className="px-6 py-3 font-semibold">Category</th>
                  <th className="px-6 py-3 font-semibold">Risk Level</th>
                  <th className="px-6 py-3 font-semibold">
                    Deadline / Trigger
                  </th>
                  <th className="px-6 py-3 font-semibold">Source</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {docs.map((doc) => (
                  <tr key={doc.id} className="hover:bg-slate-50/70">
                    <td className="px-6 py-3.5 font-medium text-slate-900">
                      {doc.title}
                    </td>
                    <td className="px-6 py-3.5 text-slate-600">
                      {doc.docType}
                    </td>
                    <td className="px-6 py-3.5">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                          doc.riskLevel === "HIGH_RISK"
                            ? "bg-rose-100 text-rose-800"
                            : doc.riskLevel === "CAUTION"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-emerald-100 text-emerald-800"
                        }`}
                      >
                        {doc.riskLevel}
                      </span>
                    </td>
                    <td className="px-6 py-3.5 text-slate-600">
                      {doc.deadline}
                    </td>
                    <td className="px-6 py-3.5 text-slate-500">
                      {doc.isSimulated ? "Synthetic Demo" : "Live AI Scan"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
