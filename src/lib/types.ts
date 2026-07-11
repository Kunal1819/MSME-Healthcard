export type BusinessType = "NTC" | "NTB" | "Existing";

export interface MSMEProfile {
  id: string;
  name: string;
  sector: string;
  city: string;
  businessType: BusinessType;
  story: string;
  hasEPFO: boolean;
}

export interface NormalizedInputs {
  monthly_revenue: number; // INR
  revenue_variance_pct: number; // coefficient of variation, %
  filing_regularity_pct: number; // % of GST filings on time
  avg_bank_balance: number; // INR
  bounced_payment_count: number; // count over observed period
  payroll_headcount_trend_pct: number; // % change in headcount, can be negative
  months_of_data_available: number;
  data_sources_available: string[]; // e.g. ["GST","UPI","AA","EPFO"]
}

export type Band = "Poor" | "Bad" | "Average" | "Good" | "Excellent";

export interface PillarScore {
  key: "revenueStability" | "complianceHealth" | "cashFlowDiscipline" | "formality";
  label: string;
  score: number; // 0-100
  weight: number; // effective weight used (post redistribution)
  included: boolean;
}

export interface Flag {
  type: "risk" | "strength";
  label: string;
}

export interface ScoreResult {
  composite: number;
  band: Band;
  pillars: PillarScore[];
  flags: Flag[];
  confidenceDiscountApplied: boolean;
  inputs: NormalizedInputs;
}

export interface Narrative {
  strength: string;
  risk: string;
  recommendations: string[];
  recommendedAction: string;
}

export interface Assessment {
  profile: MSMEProfile;
  score: ScoreResult;
  narrative: Narrative;
}
