"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import {
  FileText,
  Upload,
  Volume2,
  VolumeX,
  ShieldCheck,
  AlertTriangle,
  ShieldAlert,
  Check,
  X,
  Loader2,
  Sparkles,
  BookOpen,
  Calendar,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Plus,
  History,
  LayoutDashboard,
  ChevronRight,
  Clock,
  FileSearch,
  Lock,
} from "lucide-react";
import { SAMPLE_DOCS } from "@/lib/samples";
import type { DocumentAnalysis, RiskLevel } from "@/lib/types";

const RISK_THEME: Record<
  RiskLevel,
  {
    label: string;
    badgeBg: string;
    badgeText: string;
    ring: string;
    Icon: typeof ShieldCheck;
  }
> = {
  SAFE: {
    label: "Verified Safe",
    badgeBg: "bg-emerald-50",
    badgeText: "text-emerald-800",
    ring: "border-emerald-200",
    Icon: ShieldCheck,
  },
  CAUTION: {
    label: "Needs Caution",
    badgeBg: "bg-amber-50",
    badgeText: "text-amber-800",
    ring: "border-amber-200",
    Icon: AlertTriangle,
  },
  HIGH_RISK: {
    label: "High Scam Risk",
    badgeBg: "bg-rose-50",
    badgeText: "text-rose-800",
    ring: "border-rose-200",
    Icon: ShieldAlert,
  },
};

export default function HomePage() {
  const [inputText, setInputText] = useState(SAMPLE_DOCS[2].sourceText);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageMime, setImageMime] = useState("image/jpeg");
  const [analysis, setAnalysis] = useState<DocumentAnalysis>(SAMPLE_DOCS[2]);
  const [history, setHistory] = useState<DocumentAnalysis[]>(SAMPLE_DOCS);
  const [checkStates, setCheckStates] = useState<
    Record<number, "pending" | "done" | "flag">
  >({});
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const [zoom, setZoom] = useState(100);
  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [speaking, setSpeaking] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const stopSpeech = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  };

  const handleLoadDoc = (doc: DocumentAnalysis) => {
    stopSpeech();
    setAnalysis(doc);
    setInputText(doc.sourceText);
    setImagePreview(null);
    setEditMode(false);
    setCheckStates({});
    setError(null);
    setZoom(100);
  };

  const handleNewScan = () => {
    stopSpeech();
    setInputText("");
    setImagePreview(null);
    setEditMode(true);
    setError(null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      setError("Image must be under 4 MB.");
      return;
    }
    setImageMime(file.type || "image/jpeg");
    const reader = new FileReader();
    reader.onload = () => {
      setImagePreview(reader.result as string);
      setEditMode(false);
      setError(null);
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async () => {
    if (!inputText.trim() && !imagePreview) {
      setError("Paste document text or upload a photo first.");
      return;
    }
    stopSpeech();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: inputText,
          imageBase64: imagePreview || "",
          mimeType: imageMime,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Analysis failed.");
      setAnalysis(data);
      setHistory((prev) =>
        [data, ...prev.filter((d) => d.id !== data.id)].slice(0, 6),
      );
      setCheckStates({});
      setEditMode(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const toggleSpeak = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setError("Audio read-aloud is not supported in this browser.");
      return;
    }
    if (speaking) {
      stopSpeech();
      return;
    }
    const textToRead =
      lang === "bn"
        ? `${analysis.summaryBn} ${analysis.riskReasonBn}`
        : `${analysis.summaryEn} ${analysis.riskReasonEn}`;

    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.lang = lang === "bn" ? "bn-BD" : "en-US";
    utterance.rate = 0.95;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const setItemState = (idx: number, next: "done" | "flag") => {
    setCheckStates((prev) => ({
      ...prev,
      [idx]: prev[idx] === next ? "pending" : next,
    }));
  };

  const doneCount = analysis.actions.filter(
    (_, i) => checkStates[i] === "done",
  ).length;
  const flagCount =
    analysis.actions.filter((_, i) => checkStates[i] === "flag").length +
    (analysis.riskLevel === "HIGH_RISK" ? 1 : 0);
  const pendingCount = analysis.actions.length - doneCount;

  const risk = RISK_THEME[analysis.riskLevel];
  const RiskIcon = risk.Icon;

  return (
    <div className="flex h-screen overflow-hidden bg-[#F5F6F5] text-slate-900">
      {/* Left App-Shell Sidebar (Desktop) */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200/80 bg-[#0F2A22] text-slate-100 lg:flex">
        <div className="flex items-center gap-2.5 border-b border-white/10 px-5 py-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-400 text-[#0F2A22]">
            <FileSearch className="h-4 w-4 stroke-[2.5]" />
          </div>
          <div>
            <p className="text-sm font-semibold tracking-tight text-white">
              ShohojDocs
            </p>
            <p className="text-[10px] font-medium text-emerald-300/80">
              Plain-Bangla X-Ray
            </p>
          </div>
        </div>

        <div className="p-3">
          <button
            type="button"
            onClick={handleNewScan}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-3 py-2.5 text-xs font-semibold text-[#0A1F18] shadow-sm transition hover:bg-emerald-400"
          >
            <Plus className="h-4 w-4" />
            New Document Scan
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-2">
          <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-wider text-white/40">
            Workspace
          </p>
          <div className="space-y-0.5">
            <button
              type="button"
              onClick={() => setEditMode(false)}
              className="flex w-full items-center gap-2.5 rounded-lg bg-white/10 px-2.5 py-2 text-xs font-medium text-white"
            >
              <LayoutDashboard className="h-3.5 w-3.5 text-emerald-300" />
              Active Audit
            </button>
            <Link
              href="/docs"
              className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium text-white/70 transition hover:bg-white/5 hover:text-white"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Docs & Rubric
            </Link>
          </div>

          <p className="mb-2 mt-6 px-2 text-[10px] font-semibold uppercase tracking-wider text-white/40">
            Recent & Samples
          </p>
          <div className="space-y-1">
            {history.map((doc) => {
              const active = analysis.id === doc.id && !editMode;
              return (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => handleLoadDoc(doc)}
                  className={`flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left transition ${
                    active
                      ? "bg-white/12 text-white"
                      : "text-white/65 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-300/80" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-medium">
                      {doc.docType}
                    </p>
                    <p className="truncate text-[10px] text-white/45">
                      {doc.isSimulated ? "Synthetic Demo" : "Live AI Scan"}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </nav>

        <div className="border-t border-white/10 p-4">
          <div className="flex items-center gap-2 rounded-lg bg-white/5 p-2.5">
            <Lock className="h-3.5 w-3.5 shrink-0 text-emerald-300" />
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-white">
                SDG 10.2 Inclusion
              </p>
              <p className="text-[10px] text-white/50">
                Server-side AI · Private
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        {/* Top Breadcrumb & Action Bar */}
        <header className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
              <span className="font-medium text-slate-600">ShohojDocs</span>
              <ChevronRight className="h-3 w-3" />
              <span className="truncate">{analysis.docType}</span>
            </div>
            <div className="mt-0.5 flex items-center gap-2">
              <h1 className="truncate text-sm font-semibold text-slate-900 sm:text-base">
                {analysis.title}
              </h1>
              <span
                className={`hidden items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold sm:inline-flex ${risk.badgeBg} ${risk.badgeText} ${risk.ring}`}
              >
                <RiskIcon className="h-3 w-3" />
                {risk.label}
              </span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {/* Language Switcher */}
            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs">
              <button
                type="button"
                onClick={() => {
                  stopSpeech();
                  setLang("bn");
                }}
                className={`rounded-md px-2.5 py-1 font-medium transition ${
                  lang === "bn"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                বাংলা
              </button>
              <button
                type="button"
                onClick={() => {
                  stopSpeech();
                  setLang("en");
                }}
                className={`rounded-md px-2.5 py-1 font-medium transition ${
                  lang === "en"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
            >
              <Upload className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Upload</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />

            <button
              type="button"
              onClick={handleAnalyze}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F3D2E] px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#14523E] disabled:opacity-60"
            >
              {loading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
              )}
              <span>{loading ? "Analyzing..." : "Analyze Doc"}</span>
            </button>
          </div>
        </header>

        {/* Mobile Sample Switcher */}
        <div className="flex gap-1.5 overflow-x-auto border-b border-slate-200 bg-white px-4 py-2 lg:hidden">
          {SAMPLE_DOCS.map((doc) => (
            <button
              key={doc.id}
              type="button"
              onClick={() => handleLoadDoc(doc)}
              className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${
                analysis.id === doc.id
                  ? "bg-[#0F3D2E] text-white"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {doc.docType}
            </button>
          ))}
        </div>

        {/* Split Workspace: Paper Viewer + Audit Rail */}
        <div className="grid flex-1 overflow-hidden lg:grid-cols-[1.1fr_0.9fr]">
          {/* Left: Document Viewer */}
          <section className="flex flex-col overflow-hidden border-r border-slate-200 bg-[#ECEEEB]">
            {/* Viewer Toolbar */}
            <div className="flex shrink-0 items-center justify-between border-b border-slate-200 bg-white/80 px-4 py-2 backdrop-blur">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="rounded border border-slate-200 bg-white px-2 py-0.5 font-medium text-slate-700">
                  1 / 1
                </span>
                <div className="hidden h-4 w-px bg-slate-200 sm:block" />
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(80, z - 10))}
                  className="rounded p-1 hover:bg-slate-100"
                  title="Zoom out"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                </button>
                <span className="w-10 text-center font-medium text-slate-700">
                  {zoom}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(130, z + 10))}
                  className="rounded p-1 hover:bg-slate-100"
                  title="Zoom in"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom(100)}
                  className="rounded p-1 hover:bg-slate-100"
                  title="Reset zoom"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setEditMode((v) => !v)}
                className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-50"
              >
                {editMode ? "Preview Sheet" : "Edit / Paste Text"}
              </button>
            </div>

            {/* Paper Canvas */}
            <div className="flex-1 overflow-auto p-4 sm:p-6">
              {error && (
                <div className="mx-auto mb-4 max-w-xl rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700">
                  {error}
                </div>
              )}

              <div
                style={{ fontSize: `${zoom}%` }}
                className="mx-auto min-h-[420px] max-w-xl rounded-xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all sm:p-8"
              >
                {/* Fake Official Letterhead */}
                <div className="mb-5 flex items-start justify-between border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                      Source Document Viewer
                    </p>
                    <h2 className="mt-1 text-base font-semibold text-slate-900">
                      {analysis.docType}
                    </h2>
                  </div>
                  <span className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-medium text-slate-600">
                    {analysis.isSimulated ? "Synthetic Demo" : "Uploaded"}
                  </span>
                </div>

                {imagePreview ? (
                  <div className="relative overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
                    <img
                      src={imagePreview}
                      alt="Uploaded document"
                      className="max-h-[480px] w-full object-contain"
                    />
                    <button
                      type="button"
                      onClick={() => setImagePreview(null)}
                      className="absolute right-2 top-2 rounded-md bg-slate-900/80 px-2.5 py-1 text-[11px] font-medium text-white hover:bg-slate-900"
                    >
                      Remove
                    </button>
                  </div>
                ) : editMode ? (
                  <textarea
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    rows={12}
                    placeholder="Paste a medical prescription, municipal notice, bank letter, or suspicious SMS here..."
                    className="w-full resize-none rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-800 focus:border-[#0F3D2E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F3D2E]/10"
                  />
                ) : (
                  <pre className="whitespace-pre-wrap font-mono text-xs leading-7 text-slate-700">
                    {inputText ||
                      "Click 'Edit / Paste Text' or upload a photo to begin."}
                  </pre>
                )}

                {/* Extracted Metadata Strip */}
                {analysis.extractedFields.length > 0 && (
                  <div className="mt-6 grid grid-cols-2 gap-2 border-t border-slate-100 pt-4 sm:grid-cols-3">
                    {analysis.extractedFields.map((field) => (
                      <div
                        key={field.key}
                        className="rounded-lg bg-slate-50 px-3 py-2"
                      >
                        <p className="text-[10px] font-medium uppercase tracking-wide text-slate-400">
                          {field.key}
                        </p>
                        <p className="mt-0.5 text-xs font-semibold text-slate-800">
                          {field.value}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Right: Interactive Audit Rail */}
          <section className="relative flex flex-col overflow-y-auto bg-white p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-900">
                Plain-Language Audit{" "}
                <span className="ml-1 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                  {analysis.actions.length}
                </span>
              </h2>
              <span className="inline-flex items-center gap-1 rounded-md bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-600 ring-1 ring-slate-200/80">
                <Calendar className="h-3 w-3 text-[#0F3D2E]" />
                {analysis.deadline}
              </span>
            </div>

            {/* Ecair-Style KPI Tiles */}
            <div className="mb-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-[#EEF2FF] p-3.5 text-center">
                <div className="mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-blue-600/10 text-blue-700">
                  <Clock className="h-3.5 w-3.5" />
                </div>
                <p className="text-xs font-semibold text-slate-900">
                  {pendingCount} pending checks
                </p>
                <p className="text-[10px] text-slate-500">Tap ✓ to mark done</p>
              </div>
              <div
                className={`rounded-xl p-3.5 text-center ${
                  flagCount > 0 ? "bg-[#FEF3C7]" : "bg-emerald-50"
                }`}
              >
                <div
                  className={`mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full ${
                    flagCount > 0
                      ? "bg-amber-600/15 text-amber-800"
                      : "bg-emerald-600/15 text-emerald-800"
                  }`}
                >
                  <AlertTriangle className="h-3.5 w-3.5" />
                </div>
                <p className="text-xs font-semibold text-slate-900">
                  {flagCount} risk {flagCount === 1 ? "alert" : "alerts"}
                </p>
                <p className="text-[10px] text-slate-600">{risk.label}</p>
              </div>
            </div>

            {/* Plain-Bangla Summary Card */}
            <div
              className={`mb-5 rounded-xl border p-4 ${risk.badgeBg} ${risk.ring}`}
            >
              <p
                className={`mb-1 text-[10px] font-bold uppercase tracking-wider ${risk.badgeText}`}
              >
                {lang === "bn" ? "সহজ সারসংক্ষেপ" : "Plain Summary"}
              </p>
              <p className="text-sm leading-relaxed text-slate-900">
                {lang === "bn" ? analysis.summaryBn : analysis.summaryEn}
              </p>
              <p className={`mt-2 text-xs font-medium ${risk.badgeText}`}>
                {lang === "bn" ? analysis.riskReasonBn : analysis.riskReasonEn}
              </p>
            </div>

            {/* Interactive Check Cards (Ecair Style) */}
            <div className="space-y-2.5 pb-16">
              {analysis.actions.map((item, idx) => {
                const state = checkStates[idx] || "pending";
                return (
                  <div
                    key={idx}
                    className={`flex items-start justify-between gap-3 rounded-xl border p-3.5 transition ${
                      state === "done"
                        ? "border-emerald-200 bg-emerald-50/40"
                        : state === "flag"
                          ? "border-amber-300 bg-amber-50/60"
                          : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                          item.urgent
                            ? "bg-amber-100 text-amber-700"
                            : "bg-blue-50 text-blue-600"
                        }`}
                      >
                        {item.urgent ? (
                          <AlertTriangle className="h-3 w-3" />
                        ) : (
                          <Clock className="h-3 w-3" />
                        )}
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-slate-900">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                          {item.detail}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center rounded-lg border border-slate-200 bg-white p-0.5">
                      <button
                        type="button"
                        onClick={() => setItemState(idx, "flag")}
                        title="Flag for review"
                        className={`rounded-md p-1.5 transition ${
                          state === "flag"
                            ? "bg-amber-600 text-white"
                            : "text-slate-400 hover:bg-slate-100 hover:text-amber-700"
                        }`}
                      >
                        <X className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setItemState(idx, "done")}
                        title="Mark understood / done"
                        className={`rounded-md p-1.5 transition ${
                          state === "done"
                            ? "bg-emerald-600 text-white"
                            : "text-slate-400 hover:bg-slate-100 hover:text-emerald-700"
                        }`}
                      >
                        <Check className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Floating Voice Read-Aloud Pill */}
            <button
              type="button"
              onClick={toggleSpeak}
              className={`fixed bottom-5 right-5 z-20 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold shadow-lg transition ${
                speaking
                  ? "bg-rose-600 text-white hover:bg-rose-700"
                  : "bg-[#0F3D2E] text-white hover:bg-[#14523E]"
              }`}
            >
              {speaking ? (
                <>
                  <VolumeX className="h-4 w-4" />
                  Stop Audio
                </>
              ) : (
                <>
                  <Volume2 className="h-4 w-4 text-emerald-300" />
                  {lang === "bn" ? "শুনুন (Bangla)" : "Listen (EN)"}
                </>
              )}
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}
