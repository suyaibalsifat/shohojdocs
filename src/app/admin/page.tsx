"use client";

import { Fragment, useState, useSyncExternalStore } from "react";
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
  ChevronDown,
  ChevronUp,
  Download,
} from "lucide-react";
import {
  getClientHistory,
  getServerHistory,
  resetHistoryToSamples,
  subscribeHistory,
} from "@/lib/history";
import type { RiskLevel } from "@/lib/types";

export default function AdminPage() {
  const docs = useSyncExternalStore(
    subscribeHistory,
    getClientHistory,
    getServerHistory,
  );
  const [filter, setFilter] = useState<"ALL" | RiskLevel>("ALL");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [resetMsg, setResetMsg] = useState<string | null>(null);

  const handleReset = () => {
    resetHistoryToSamples();
    setExpandedId(null);
    setFilter("ALL");
    setResetMsg("History reset to the 3 synthetic baseline documents.");
    setTimeout(() => setResetMsg(null), 3500);
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(docs, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `shohojdocs-audit-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const visibleDocs =
    filter === "ALL" ? docs : docs.filter((d) => d.riskLevel === filter);
  const liveCount = docs.filter((d) => !d.isSimulated).length;
  const highRiskCount = docs.filter((d) => d.riskLevel === "HIGH_RISK").length;
  const cautionCount = docs.filter((d) => d.riskLevel === "CAUTION").length;
  const safeCount = docs.filter((d) => d.riskLevel === "SAFE").length;

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-slate-900">
      <header className="border-b border-slate-200 bg-white px-4 py-3.5 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F2A22] text-emerald-300">
              <FileSearch className="h-4 w-4 stroke-[2.5]" />
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-tight sm:text-base">
                ShohojDocs Admin Dashboard
              </h1>
              <p className="text-[11px] text-slate-500">
                Scam-Radar &amp; Scan History Audit · Role: ADMIN
              </p>
            </div>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/app"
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
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              <Download className="h-3.5 w-3.5" />
              Export JSON
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F3D2E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#14523E]"
            >
              <RotateCcw className="h-3.5 w-3.5 text-emerald-300" />
              Reset Baseline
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
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-medium text-slate-500">
                Total Documents
              </span>
              <Activity className="h-4 w-4 text-[#0F3D2E]" />
            </div>
            <p className="mt-2 text-2xl font-bold text-slate-900">
              {docs.length}
            </p>
            <p className="mt-1 text-[11px] text-slate-500">
              {liveCount} live AI scan{liveCount === 1 ? "" : "s"} ·{" "}
              {docs.length - liveCount} sample
            </p>
          </div>

          <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-5 shadow-xs">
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
              Advance-fee / pressure patterns
            </p>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 shadow-xs">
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
              Deadlines / penalty notices
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-emerald-800">
                No Warning Signs
              </span>
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="mt-2 text-2xl font-bold text-emerald-900">
              {safeCount}
            </p>
            <p className="mt-1 text-[11px] text-emerald-800/80">
              Routine instructions
            </p>
          </div>
        </div>

        {/* Full History Audit Table */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-6 py-4">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                Complete Scan History &amp; Risk Log
              </h2>
              <p className="text-xs text-slate-500">
                Live scans from Workspace + 3 synthetic baseline samples. Click
                any row to inspect.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-lg bg-slate-100 p-0.5 text-[11px] font-semibold">
                {(["ALL", "HIGH_RISK", "CAUTION", "SAFE"] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setFilter(r)}
                    className={`rounded-md px-2.5 py-1 transition ${
                      filter === r
                        ? "bg-white text-slate-900 shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {r === "ALL" ? "All" : r}
                  </button>
                ))}
              </div>
              <Link
                href="/login"
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900"
              >
                <LogOut className="h-3.5 w-3.5" />
                Switch Role
              </Link>
            </div>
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
                  <th className="px-6 py-3 text-right font-semibold">
                    Inspect
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {visibleDocs.map((doc) => {
                  const isOpen = expandedId === doc.id;
                  return (
                    <Fragment key={doc.id}>
                      <tr
                        onClick={() => setExpandedId(isOpen ? null : doc.id)}
                        className="cursor-pointer hover:bg-slate-50/80"
                      >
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
                          {doc.isSimulated
                            ? "Synthetic Sample"
                            : "Live AI Scan"}
                        </td>
                        <td className="px-6 py-3.5 text-right text-slate-400">
                          {isOpen ? (
                            <ChevronUp className="ml-auto h-4 w-4" />
                          ) : (
                            <ChevronDown className="ml-auto h-4 w-4" />
                          )}
                        </td>
                      </tr>
                      {isOpen && (
                        <tr className="bg-slate-50/70">
                          <td colSpan={6} className="px-6 py-4">
                            <div className="grid gap-4 md:grid-cols-2">
                              <div>
                                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                  Bangla &amp; English Summary
                                </p>
                                <p className="mt-1 text-xs leading-relaxed text-slate-800">
                                  {doc.summaryBn}
                                </p>
                                <p className="mt-1.5 text-xs text-slate-600">
                                  {doc.summaryEn}
                                </p>
                              </div>
                              <div>
                                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                  Extracted Fields &amp; Source Snippet
                                </p>
                                <div className="mt-1 flex flex-wrap gap-1.5">
                                  {doc.extractedFields.map((f) => (
                                    <span
                                      key={f.key}
                                      className="rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px]"
                                    >
                                      <strong>{f.key}:</strong> {f.value}
                                    </span>
                                  ))}
                                </div>
                                <pre className="mt-2 max-h-24 overflow-auto rounded-lg border border-slate-200 bg-white p-2.5 font-mono text-[11px] text-slate-600">
                                  {doc.sourceText}
                                </pre>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
