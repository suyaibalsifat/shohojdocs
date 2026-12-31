"use client";

import { useState, useRef, useSyncExternalStore } from "react";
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
  Home,
  ChevronRight,
  Clock,
  FileSearch,
  Lock,
  ArrowLeft,
  Send,
} from "lucide-react";
import { splitRisky } from "@/lib/highlight";
import { SAMPLE_DOCS } from "@/lib/samples";
import {
  getClientHistory,
  getServerHistory,
  saveScanToHistory,
  subscribeHistory,
} from "@/lib/history";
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
    label: "No Warning Signs",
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
    label: "High Risk",
    badgeBg: "bg-rose-50",
    badgeText: "text-rose-800",
    ring: "border-rose-200",
    Icon: ShieldAlert,
  },
};

export default function WorkspacePage() {
  const history = useSyncExternalStore(
    subscribeHistory,
    getClientHistory,
    getServerHistory,
  );

  const [inputText, setInputText] = useState(SAMPLE_DOCS[2].sourceText);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageMime, setImageMime] = useState("image/jpeg");
  const [fileName, setFileName] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<DocumentAnalysis | null>(
    SAMPLE_DOCS[2],
  );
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
    setFileName(null);
    setEditMode(false);
    setCheckStates({});
    setError(null);
    setZoom(100);
  };

  const handleNewScan = () => {
    stopSpeech();
    setAnalysis(null);
    setInputText("");
    setImagePreview(null);
    setFileName(null);
    setEditMode(true);
    setCheckStates({});
    setError(null);
  };

  const processSelectedFile = async (file: File) => {
    stopSpeech();
    setError(null);

    const isTextFile =
      file.type === "text/plain" || file.name.toLowerCase().endsWith(".txt");

    if (isTextFile) {
      if (file.size > 512 * 1024) {
        setError("Text file must be under 512 KB.");
        return;
      }
      const content = await file.text();
      if (!content.trim()) {
        setError("The uploaded .txt file is empty.");
        return;
      }
      setImagePreview(null);
      setInputText(content.slice(0, 8000));
      setFileName(file.name);
      setAnalysis(null);
      setCheckStates({});
      setEditMode(true);
      return;
    }

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Please upload a .txt file or a JPG, PNG, or WEBP image.");
      return;
    }

    if (file.size > 4 * 1024 * 1024) {
      setError("Image must be under 4 MB.");
      return;
    }

    setImageMime(file.type || "image/jpeg");
    const reader = new FileReader();
    reader.onload = () => {
      setImagePreview(reader.result as string);
      setInputText("");
      setFileName(file.name);
      setAnalysis(null);
      setCheckStates({});
      setEditMode(false);
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    await processSelectedFile(file);
  };

  const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) await processSelectedFile(file);
  };

  const handleAnalyze = async () => {
    if (!inputText.trim() && !imagePreview) {
      setError("Paste text, upload a .txt file, or upload a photo first.");
      return;
    }
    stopSpeech();
    setLoading(true);
    setError(null);
    setAnalysis(null);
    setCheckStates({});

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: imagePreview ? "" : inputText,
          imageBase64: imagePreview || "",
          mimeType: imageMime,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Analysis failed.");

      const savedDoc: DocumentAnalysis = {
        ...data,
        sourceText:
          data.sourceText ||
          (fileName ? `Uploaded File: ${fileName}` : inputText),
      };
      setAnalysis(savedDoc);
      saveScanToHistory(savedDoc);
      setEditMode(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const toggleSpeak = () => {
    if (!analysis) return;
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
    utterance.onerror = () => {
      setSpeaking(false);
      setError(
        lang === "bn"
          ? "Bangla voice is unavailable on this browser. Switch to EN or enable bn-BD TTS."
          : "Audio playback failed on this browser.",
      );
    };
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const setItemState = (idx: number, next: "done" | "flag") => {
    setCheckStates((prev) => ({
      ...prev,
      [idx]: prev[idx] === next ? "pending" : next,
    }));
  };

  const actions = analysis?.actions ?? [];
  const doneCount = actions.filter((_, i) => checkStates[i] === "done").length;
  const flagCount =
    actions.filter((_, i) => checkStates[i] === "flag").length +
    (analysis?.riskLevel === "HIGH_RISK" ? 1 : 0);
  const pendingCount = actions.length - doneCount;

  const risk = analysis
    ? (RISK_THEME[analysis.riskLevel] ?? RISK_THEME.CAUTION)
    : null;
  const RiskIcon = risk?.Icon;

  const headerTitle = loading
    ? "Analyzing Document..."
    : analysis
      ? analysis.title
      : fileName
        ? `Ready to analyze: ${fileName}`
        : "New Document Scan";

  const headerSub = loading
    ? "AI Processing"
    : analysis
      ? analysis.docType
      : "Paste text, .txt or photo";

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F8FA] text-slate-900 lg:h-screen lg:flex-row lg:overflow-hidden">
      {/* Left Sidebar (Desktop) */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200/80 bg-[#0F2A22] text-slate-100 lg:flex">
        <Link
          href="/"
          className="flex items-center gap-2.5 border-b border-white/10 px-5 py-4 transition hover:bg-white/5"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-400 text-[#0F2A22]">
            <FileSearch className="h-4 w-4 stroke-[2.5]" />
          </div>
          <div>
            <p className="text-sm font-semibold tracking-tight text-white">
              ShohojDocs
            </p>
            <p className="text-[10px] font-medium text-emerald-300/80">
              Document Workspace
            </p>
          </div>
        </Link>

        <div className="p-3">
          <button
            type="button"
            onClick={handleNewScan}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-400 px-3 py-2.5 text-xs font-bold text-[#0A1F18] shadow-xs transition hover:bg-emerald-300"
          >
            <Plus className="h-4 w-4" />
            New Document Scan
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-2">
          <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-wider text-white/40">
            Navigation
          </p>
          <div className="space-y-0.5">
            <Link
              href="/"
              className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium text-white/75 transition hover:bg-white/5 hover:text-white"
            >
              <Home className="h-3.5 w-3.5 text-emerald-300" />
              Home
            </Link>
            <Link
              href="/docs"
              className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium text-white/75 transition hover:bg-white/5 hover:text-white"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Documentation
            </Link>
          </div>

          <p className="mb-2 mt-6 px-2 text-[10px] font-semibold uppercase tracking-wider text-white/40">
            Scan History ({history.length})
          </p>
          <div className="space-y-1">
            {history.map((doc) => {
              const active = analysis?.id === doc.id;
              return (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => handleLoadDoc(doc)}
                  className={`flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left transition ${
                    active
                      ? "bg-white/15 text-white"
                      : "text-white/70 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-300/80" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-medium">{doc.title}</p>
                    <p className="truncate text-[10px] text-white/45">
                      {doc.isSimulated ? "Sample Doc" : "Live Scan"} ·{" "}
                      {doc.riskLevel}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </nav>

        <div className="border-t border-white/10 p-4">
          <div className="flex items-center gap-2 rounded-xl bg-white/5 p-2.5">
            <Lock className="h-3.5 w-3.5 shrink-0 text-emerald-300" />
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-white">
                SDG 10.2 Accessibility
              </p>
              <p className="text-[10px] text-white/50">
                History saved in browser
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col lg:overflow-hidden">
        {/* Top Bar */}
        <header className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-slate-50 hover:text-slate-900"
              title="Back to home"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
            </Link>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <span className="font-medium text-slate-600">ShohojDocs</span>
                <ChevronRight className="h-3 w-3" />
                <span className="truncate">{headerSub}</span>
              </div>
              <div className="mt-0.5 flex items-center gap-2">
                <h1 className="truncate text-sm font-semibold text-slate-900 sm:text-base">
                  {headerTitle}
                </h1>
                {loading ? (
                  <span className="hidden items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-800 sm:inline-flex">
                    <Loader2 className="h-3 w-3 animate-spin" />
                    Processing
                  </span>
                ) : (
                  risk &&
                  RiskIcon && (
                    <span
                      className={`hidden items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold sm:inline-flex ${risk.badgeBg} ${risk.badgeText} ${risk.ring}`}
                    >
                      <RiskIcon className="h-3 w-3" />
                      {risk.label}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs">
              <button
                type="button"
                onClick={() => {
                  stopSpeech();
                  setLang("bn");
                }}
                className={`rounded-md px-2.5 py-1 font-medium transition ${
                  lang === "bn"
                    ? "bg-white text-slate-900 shadow-xs"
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
                    ? "bg-white text-slate-900 shadow-xs"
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
              <span className="hidden sm:inline">Upload .txt / Photo</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,.txt,text/plain"
              onChange={handleFileChange}
              className="hidden"
            />

            <button
              type="button"
              onClick={handleAnalyze}
              disabled={loading || (!inputText.trim() && !imagePreview)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F3D2E] px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:bg-[#14523E] disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
              )}
              <span>{loading ? "Processing..." : "Analyze"}</span>
            </button>
          </div>
        </header>

        {/* Mobile History & New Scan Strip */}
        <div className="flex gap-1.5 overflow-x-auto border-b border-slate-200 bg-white px-4 py-2 lg:hidden">
          <button
            type="button"
            onClick={handleNewScan}
            className="shrink-0 rounded-full border border-emerald-700 px-3 py-1 text-xs font-semibold text-[#0F3D2E]"
          >
            + New Scan
          </button>
          {history.map((doc) => (
            <button
              key={doc.id}
              type="button"
              onClick={() => handleLoadDoc(doc)}
              className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${
                analysis?.id === doc.id
                  ? "bg-[#0F3D2E] text-white"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {doc.docType}
            </button>
          ))}
        </div>

        {/* Split Workspace */}
        <div className="grid flex-1 lg:grid-cols-[1.08fr_0.92fr] lg:overflow-hidden">
          {/* Left: Document Input & Viewer */}
          <section
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            className="flex flex-col border-b border-slate-200 bg-[#EFF1EF] lg:overflow-hidden lg:border-b-0 lg:border-r"
          >
            {/* Viewer Toolbar */}
            <div className="flex shrink-0 items-center justify-between border-b border-slate-200 bg-white/90 px-4 py-2 backdrop-blur">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-medium text-slate-700">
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

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleNewScan}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-50"
                >
                  Clear / New
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (imagePreview) {
                      setImagePreview(null);
                      setFileName(null);
                      setEditMode(true);
                    } else {
                      setEditMode((v) => !v);
                    }
                  }}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-50"
                >
                  {imagePreview
                    ? "Switch to Text"
                    : editMode
                      ? "Preview Sheet"
                      : "Edit / Paste Text"}
                </button>
              </div>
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
                className="mx-auto max-w-xl rounded-2xl border border-slate-200/90 bg-white p-6 shadow-md shadow-slate-900/5 transition-all sm:p-8"
              >
                <div className="mb-4 flex items-start justify-between border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                      Document Input &amp; Viewer
                    </p>
                    <h2 className="mt-1 text-base font-semibold text-slate-900">
                      {analysis
                        ? analysis.docType
                        : fileName
                          ? fileName
                          : "Paste Text or Upload File"}
                    </h2>
                  </div>
                  <span className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-medium text-slate-600">
                    {imagePreview
                      ? "Photo Ready"
                      : analysis?.isSimulated
                        ? "Sample Doc"
                        : analysis
                          ? "Live Scan"
                          : "Draft Input"}
                  </span>
                </div>

                {imagePreview ? (
                  <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={imagePreview}
                      alt="Uploaded document"
                      className="max-h-[420px] w-full object-contain"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setImagePreview(null);
                        setFileName(null);
                        setEditMode(true);
                      }}
                      className="absolute right-2 top-2 rounded-lg bg-slate-900/80 px-2.5 py-1 text-[11px] font-medium text-white hover:bg-slate-900"
                    >
                      Remove
                    </button>
                  </div>
                ) : editMode ? (
                  <div>
                    <textarea
                      value={inputText}
                      onChange={(e) => {
                        setInputText(e.target.value);
                        if (analysis?.isSimulated) {
                          setAnalysis(null);
                          setCheckStates({});
                        }
                      }}
                      onKeyDown={(e) => {
                        if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                          e.preventDefault();
                          void handleAnalyze();
                        }
                      }}
                      rows={11}
                      placeholder="Paste a medical prescription, municipal tax notice, or suspicious SMS here—or drop/upload a .txt or photo file..."
                      className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-800 focus:border-[#0F3D2E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F3D2E]/10"
                    />
                    <p className="mt-1.5 text-[11px] text-slate-400">
                      Tip: Press Ctrl+Enter (or click Analyze Document below) to
                      run AI analysis.
                    </p>
                  </div>
                ) : (
                  <pre className="whitespace-pre-wrap font-mono text-xs leading-7 text-slate-700">
                    {!inputText
                      ? "Click 'Edit / Paste Text' or upload a .txt / photo file to begin."
                      : !analysis || analysis.riskLevel === "SAFE"
                        ? inputText
                        : splitRisky(inputText).map((p, i) =>
                            p.risky ? (
                              <mark
                                key={i}
                                className="rounded bg-rose-200 px-1 font-bold text-rose-900 ring-1 ring-rose-400"
                              >
                                {p.part}
                              </mark>
                            ) : (
                              p.part
                            ),
                          )}
                  </pre>
                )}

                {/* Submit & Upload Action Bar */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    Upload Photo / .txt
                  </button>

                  <button
                    type="button"
                    onClick={handleAnalyze}
                    disabled={loading || (!inputText.trim() && !imagePreview)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0F3D2E] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#14523E] disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Analyzing with AI...
                      </>
                    ) : (
                      <>
                        <Send className="h-3.5 w-3.5 text-emerald-300" />
                        Analyze Document
                      </>
                    )}
                  </button>
                </div>

                {analysis && analysis.extractedFields.length > 0 && (
                  <div className="mt-5 grid grid-cols-2 gap-2 border-t border-slate-100 pt-4 sm:grid-cols-3">
                    {analysis.extractedFields.map((field) => (
                      <div
                        key={field.key}
                        className="rounded-xl bg-slate-50 px-3 py-2"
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

          {/* Right: Live Processing / Empty State / Audit Results */}
          <section className="relative flex flex-col bg-white p-5 sm:p-6 lg:overflow-y-auto">
            {loading ? (
              <div className="flex flex-1 flex-col items-center justify-center py-12 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-[#0F3D2E] ring-1 ring-emerald-200">
                  <Loader2 className="h-7 w-7 animate-spin" />
                </div>
                <h2 className="mt-5 text-base font-bold text-slate-900">
                  Running AI Document X-Ray...
                </h2>
                <p className="mt-1 max-w-xs text-xs text-slate-500">
                  Sending your{" "}
                  {imagePreview ? "uploaded photo" : "document text"} to AI for
                  plain-Bangla translation and risk checks.
                </p>

                <div className="mt-6 w-full max-w-xs space-y-2 text-left text-xs">
                  <div className="flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-emerald-900">
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    1. Input received &amp; validated
                  </div>
                  <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-slate-700">
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-[#0F3D2E]" />
                    2. Extracting deadlines, fees &amp; dosages
                  </div>
                  <div className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-white px-3.5 py-2.5 text-slate-400">
                    <Clock className="h-3.5 w-3.5" />
                    3. Building Bangla summary &amp; risk verdict
                  </div>
                </div>
              </div>
            ) : !analysis ? (
              <div className="flex flex-1 flex-col items-center justify-center py-12 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-600">
                  <Sparkles className="h-6 w-6 text-[#0F3D2E]" />
                </div>
                <h2 className="mt-4 text-base font-bold text-slate-900">
                  {error ? "Analysis could not complete" : "Ready to Analyze"}
                </h2>
                <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-slate-500">
                  {error
                    ? error
                    : "Paste text, drop a .txt file, or upload a photo on the left—then click 'Analyze Document' to generate a plain-Bangla summary, risk verdict, and checklist."}
                </p>
                {(inputText.trim() || imagePreview) && (
                  <button
                    type="button"
                    onClick={handleAnalyze}
                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#0F3D2E] px-5 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-[#14523E]"
                  >
                    <Send className="h-3.5 w-3.5 text-emerald-300" />
                    Analyze Document Now
                  </button>
                )}
              </div>
            ) : (
              <>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <h2 className="text-sm font-semibold text-slate-900">
                      List of checks
                    </h2>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
                      {actions.length}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600 ring-1 ring-slate-200/80">
                    <Calendar className="h-3 w-3 text-[#0F3D2E]" />
                    {analysis.deadline}
                  </span>
                </div>

                {analysis.riskLevel === "HIGH_RISK" && (
                  <div
                    role="alert"
                    className="mb-4 rounded-2xl bg-rose-700 p-4 text-white shadow-md"
                  >
                    <p className="text-xl font-bold leading-snug sm:text-2xl">
                      {lang === "bn"
                        ? "সতর্কতা! উচ্চ ঝুঁকি শনাক্ত হয়েছে"
                        : "Warning! High Risk Detected"}
                    </p>
                    <p className="mt-1 text-xs text-rose-100 sm:text-sm">
                      {lang === "bn"
                        ? analysis.riskReasonBn
                        : analysis.riskReasonEn}
                    </p>
                  </div>
                )}

                <div className="mb-5 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-[#EFF3FF] p-4 text-center">
                    <div className="mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-white">
                      <Clock className="h-3.5 w-3.5" />
                    </div>
                    <p className="text-xs font-semibold text-slate-900">
                      {pendingCount} pending checks
                    </p>
                    <p className="text-[10px] text-slate-500">
                      Tap ✓ to mark done
                    </p>
                  </div>
                  <div
                    className={`rounded-2xl p-4 text-center ${
                      flagCount > 0 ? "bg-[#FFF1DF]" : "bg-emerald-50"
                    }`}
                  >
                    <div
                      className={`mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full text-white ${
                        flagCount > 0 ? "bg-amber-600" : "bg-emerald-600"
                      }`}
                    >
                      <AlertTriangle className="h-3.5 w-3.5" />
                    </div>
                    <p className="text-xs font-semibold text-slate-900">
                      {flagCount} risk {flagCount === 1 ? "alert" : "alerts"}
                    </p>
                    <p className="text-[10px] text-slate-600">{risk?.label}</p>
                  </div>
                </div>

                {risk && (
                  <div
                    className={`mb-5 rounded-2xl border p-4 ${risk.badgeBg} ${risk.ring}`}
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
                      {lang === "bn"
                        ? analysis.riskReasonBn
                        : analysis.riskReasonEn}
                    </p>
                  </div>
                )}

                <div className="space-y-2.5 pb-20">
                  {actions.map((item, idx) => {
                    const state = checkStates[idx] || "pending";
                    return (
                      <div
                        key={idx}
                        className={`flex items-start justify-between gap-3 rounded-2xl border p-4 transition ${
                          state === "done"
                            ? "border-emerald-200 bg-emerald-50/40"
                            : state === "flag"
                              ? "border-amber-300 bg-amber-50/60"
                              : "border-slate-200/90 bg-white shadow-2xs hover:border-slate-300"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <span
                            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                              item.urgent
                                ? "bg-amber-100 text-amber-700"
                                : "bg-blue-50 text-blue-600"
                            }`}
                          >
                            {item.urgent ? (
                              <AlertTriangle className="h-3.5 w-3.5" />
                            ) : (
                              <Clock className="h-3.5 w-3.5" />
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

                        <div className="flex shrink-0 items-center rounded-xl border border-slate-200 bg-white p-0.5 shadow-2xs">
                          <button
                            type="button"
                            onClick={() => setItemState(idx, "flag")}
                            title="Flag for review"
                            className={`rounded-lg p-1.5 transition ${
                              state === "flag"
                                ? "bg-amber-700 text-white"
                                : "text-slate-400 hover:bg-slate-100 hover:text-amber-700"
                            }`}
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setItemState(idx, "done")}
                            title="Mark understood / done"
                            className={`rounded-lg p-1.5 transition ${
                              state === "done"
                                ? "bg-emerald-600 text-white"
                                : "text-slate-400 hover:bg-slate-100 hover:text-emerald-700"
                            }`}
                          >
                            <Check className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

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
              </>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
