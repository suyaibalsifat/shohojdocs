import { SAMPLE_DOCS } from "./samples";
import type { DocumentAnalysis } from "./types";

const STORAGE_KEY = "shohojdocs_history_v1";
const EVENT_NAME = "shohojdocs-history-change";

let cachedRaw: string | null = null;
let cachedList: DocumentAnalysis[] = SAMPLE_DOCS;

export function getServerHistory(): DocumentAnalysis[] {
  return SAMPLE_DOCS;
}

export function getClientHistory(): DocumentAnalysis[] {
  if (typeof window === "undefined") return SAMPLE_DOCS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      cachedRaw = null;
      cachedList = SAMPLE_DOCS;
      return SAMPLE_DOCS;
    }
    if (raw === cachedRaw) return cachedList;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      cachedRaw = raw;
      cachedList = parsed;
      return cachedList;
    }
  } catch {
    // ignore storage errors
  }
  return SAMPLE_DOCS;
}

export function subscribeHistory(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const onChange = () => callback();
  window.addEventListener("storage", onChange);
  window.addEventListener(EVENT_NAME, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT_NAME, onChange);
  };
}

export function saveScanToHistory(doc: DocumentAnalysis) {
  if (typeof window === "undefined") return;
  const current = getClientHistory();
  const next = [doc, ...current.filter((item) => item.id !== doc.id)].slice(
    0,
    30,
  );
  try {
    const serialized = JSON.stringify(next);
    window.localStorage.setItem(STORAGE_KEY, serialized);
    cachedRaw = serialized;
    cachedList = next;
    window.dispatchEvent(new Event(EVENT_NAME));
  } catch {
    // ignore quota errors
  }
}

export function resetHistoryToSamples() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    cachedRaw = null;
    cachedList = SAMPLE_DOCS;
    window.dispatchEvent(new Event(EVENT_NAME));
  } catch {
    // ignore storage errors
  }
}
