import type { Assessment } from "./types";
import { recommendedActionFor } from "./scoring";

export function toOcenPayload(a: Assessment) {
  return {
    applicant_id: a.profile.id,
    applicant_name: a.profile.name,
    composite_score: a.score.composite,
    risk_band: a.score.band,
    recommended_action: recommendedActionFor(a.score.band),
    score_breakdown: Object.fromEntries(
      a.score.pillars
        .filter((p) => p.included)
        .map((p) => [p.key, { score: Math.round(p.score), weight: Math.round(p.weight * 100) / 100 }])
    ),
    data_sources_used: a.score.inputs.data_sources_available,
    months_of_data: a.score.inputs.months_of_data_available,
    confidence_discount_applied: a.score.confidenceDiscountApplied,
    generated_at: new Date().toISOString(),
  };
}
