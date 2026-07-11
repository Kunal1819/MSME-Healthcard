import type { Band, Flag, NormalizedInputs, PillarScore, ScoreResult } from "./types";

const clamp = (v: number, min = 0, max = 100) => Math.max(min, Math.min(max, v));

function revenueStabilityScore(inputs: NormalizedInputs): number {
  // Lower coefficient of variation -> higher stability. 0% variance = 100, 60%+ variance -> 0
  return clamp(100 - inputs.revenue_variance_pct * 1.65);
}

function complianceHealthScore(inputs: NormalizedInputs): number {
  return clamp(inputs.filing_regularity_pct);
}

function cashFlowDisciplineScore(inputs: NormalizedInputs): number {
  const balanceRatio = inputs.avg_bank_balance / Math.max(inputs.monthly_revenue, 1);
  let score = clamp(balanceRatio * 220); // ~0.45 ratio -> ~100
  score -= inputs.bounced_payment_count * 6; // heavy penalty per bounce
  return clamp(score);
}

function formalityScore(inputs: NormalizedInputs): number {
  // headcount trend: 0% flat -> 65 baseline, scales up/down from there
  return clamp(65 + inputs.payroll_headcount_trend_pct * 2.2);
}

const BAND_THRESHOLDS: { min: number; band: Band }[] = [
  { min: 81, band: "Excellent" },
  { min: 61, band: "Good" },
  { min: 41, band: "Average" },
  { min: 21, band: "Bad" },
  { min: 0, band: "Poor" },
];

function bandFor(composite: number): Band {
  return BAND_THRESHOLDS.find((t) => composite >= t.min)!.band;
}

export function computeScore(inputs: NormalizedInputs, hasEPFO: boolean): ScoreResult {
  const baseWeights = {
    revenueStability: 0.3,
    complianceHealth: 0.25,
    cashFlowDiscipline: 0.25,
    formality: 0.2,
  };

  const rawPillars: Omit<PillarScore, "weight">[] = [
    { key: "revenueStability", label: "Revenue Stability", score: revenueStabilityScore(inputs), included: true },
    { key: "complianceHealth", label: "Compliance Health", score: complianceHealthScore(inputs), included: true },
    {
      key: "cashFlowDiscipline",
      label: "Cash Flow Discipline",
      score: cashFlowDisciplineScore(inputs),
      included: true,
    },
    {
      key: "formality",
      label: "Formality / Payroll Stability",
      score: formalityScore(inputs),
      included: hasEPFO && inputs.data_sources_available.includes("EPFO"),
    },
  ];

  const included = rawPillars.filter((p) => p.included);
  const excludedWeight = rawPillars
    .filter((p) => !p.included)
    .reduce((sum, p) => sum + baseWeights[p.key], 0);

  const totalIncludedBaseWeight = included.reduce((sum, p) => sum + baseWeights[p.key], 0);

  const pillars: PillarScore[] = rawPillars.map((p) => {
    if (!p.included) return { ...p, weight: 0 };
    const redistributed =
      baseWeights[p.key] + (excludedWeight * baseWeights[p.key]) / totalIncludedBaseWeight;
    return { ...p, weight: redistributed };
  });

  let composite = pillars.reduce((sum, p) => sum + p.score * p.weight, 0);

  const confidenceDiscountApplied = excludedWeight > 0;
  if (confidenceDiscountApplied) {
    // Fewer corroborating sources -> conservative haircut
    composite *= 0.93;
  }

  composite = clamp(Math.round(composite * 10) / 10);

  const flags: Flag[] = [];
  if (inputs.revenue_variance_pct <= 15) flags.push({ type: "strength", label: `Consistent revenue — only ${inputs.revenue_variance_pct}% variance across ${inputs.months_of_data_available} months` });
  if (inputs.revenue_variance_pct >= 28) flags.push({ type: "risk", label: `High revenue volatility — ${inputs.revenue_variance_pct}% variance` });
  if (inputs.filing_regularity_pct >= 85) flags.push({ type: "strength", label: `Strong GST compliance — ${inputs.filing_regularity_pct}% on-time filings` });
  if (inputs.filing_regularity_pct < 70) flags.push({ type: "risk", label: `Irregular GST filings — only ${inputs.filing_regularity_pct}% on time` });
  if (inputs.bounced_payment_count === 0) flags.push({ type: "strength", label: "Zero bounced payments on record" });
  if (inputs.bounced_payment_count >= 5) flags.push({ type: "risk", label: `${inputs.bounced_payment_count} bounced payments recorded` });
  if (inputs.payroll_headcount_trend_pct <= -10) flags.push({ type: "risk", label: `Shrinking payroll — headcount down ${Math.abs(inputs.payroll_headcount_trend_pct)}%` });
  if (inputs.payroll_headcount_trend_pct >= 3) flags.push({ type: "strength", label: `Growing payroll — headcount up ${inputs.payroll_headcount_trend_pct}%` });
  if (!hasEPFO) flags.push({ type: "risk", label: "No registered payroll data (informal workforce)" });

  return { composite, band: bandFor(composite), pillars, flags, confidenceDiscountApplied, inputs };
}

export function recommendedActionFor(band: Band): string {
  switch (band) {
    case "Excellent":
    case "Good":
      return "Approve";
    case "Average":
      return "Conditional approve, with monitoring";
    default:
      return "Decline / refer for manual underwriting review";
  }
}

export function generateNarrative(score: ScoreResult) {
  const strengths = score.flags.filter((f) => f.type === "strength");
  const risks = score.flags.filter((f) => f.type === "risk");

  const topStrength = strengths[0]?.label ?? "No standout strength identified in the available data.";
  const topRisk = risks[0]?.label ?? "No material risk flags identified in the available data.";

  const weakestPillar = [...score.pillars]
    .filter((p) => p.included)
    .sort((a, b) => a.score - b.score)[0];

  const recommendations = [
    weakestPillar
      ? `Focus on improving ${weakestPillar.label.toLowerCase()} (currently ${Math.round(weakestPillar.score)}/100) — this pillar is dragging the composite down the most.`
      : "Maintain current performance across all pillars.",
    score.confidenceDiscountApplied
      ? "Onboard EPFO/payroll registration to unlock the formality pillar and remove the confidence discount on the score."
      : "Continue building a longer track record to strengthen confidence in the score over time.",
  ];

  return {
    strength: topStrength,
    risk: topRisk,
    recommendations,
    recommendedAction: recommendedActionFor(score.band),
  };
}
