export type RiskLevel = "SAFE" | "CAUTION" | "HIGH_RISK";

export interface ActionItem {
  label: string;
  detail: string;
  urgent?: boolean;
}

export interface DocumentAnalysis {
  id: string;
  title: string;
  docType: string;
  summaryBn: string;
  summaryEn: string;
  riskLevel: RiskLevel;
  riskReasonBn: string;
  riskReasonEn: string;
  deadline: string;
  actions: ActionItem[];
  extractedFields: { key: string; value: string }[];
  sourceText: string;
  isSimulated?: boolean;
}
