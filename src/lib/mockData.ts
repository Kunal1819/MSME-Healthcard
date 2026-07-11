import type { MSMEProfile, NormalizedInputs } from "./types";

export const MOCK_PROFILES: MSMEProfile[] = [
  {
    id: "shree-balaji",
    name: "Shree Balaji Hardware Store",
    sector: "Retail — Hardware & Building Materials",
    city: "Nashik, Maharashtra",
    businessType: "NTC",
    story:
      "14 months of steady UPI inflow, no ITR, no registered payroll — a thin-file New-to-Credit retailer.",
    hasEPFO: false,
  },
  {
    id: "vinayak-trading",
    name: "Vinayak Trading Co.",
    sector: "Wholesale Trading — FMCG Distribution",
    city: "Indore, Madhya Pradesh",
    businessType: "Existing",
    story:
      "Has ITR and prior credit history, but GST lapses, a ~31% inflow decline, 11 bounced payments, and shrinking payroll.",
    hasEPFO: true,
  },
  {
    id: "green-leaf",
    name: "Green Leaf Textiles",
    sector: "Manufacturing — Textiles & Garments",
    city: "Tiruppur, Tamil Nadu",
    businessType: "NTB",
    story: "Moderate, stable business across all four data sources — the control case.",
    hasEPFO: true,
  },
];

export const NORMALIZED_INPUTS: Record<string, NormalizedInputs> = {
  "shree-balaji": {
    monthly_revenue: 412000,
    revenue_variance_pct: 11.5,
    filing_regularity_pct: 92,
    avg_bank_balance: 168000,
    bounced_payment_count: 0,
    payroll_headcount_trend_pct: 0,
    months_of_data_available: 14,
    data_sources_available: ["UPI", "AA", "GST"],
  },
  "vinayak-trading": {
    monthly_revenue: 1850000,
    revenue_variance_pct: 34,
    filing_regularity_pct: 61,
    avg_bank_balance: 210000,
    bounced_payment_count: 11,
    payroll_headcount_trend_pct: -18,
    months_of_data_available: 24,
    data_sources_available: ["GST", "UPI", "AA", "EPFO"],
  },
  "green-leaf": {
    monthly_revenue: 960000,
    revenue_variance_pct: 17,
    filing_regularity_pct: 85,
    avg_bank_balance: 245000,
    bounced_payment_count: 2,
    payroll_headcount_trend_pct: 4.5,
    months_of_data_available: 20,
    data_sources_available: ["GST", "UPI", "AA", "EPFO"],
  },
};
