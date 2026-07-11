import type { Assessment } from "./types";
import { recommendedActionFor } from "./scoring";

export function answerCopilotQuestion(question: string, a: Assessment): string {
  const q = question.toLowerCase();
  const { score, profile } = a;
  const risks = score.flags.filter((f) => f.type === "risk");
  const strengths = score.flags.filter((f) => f.type === "strength");
  const weakest = [...score.pillars].filter((p) => p.included).sort((x, y) => x.score - y.score)[0];
  const strongest = [...score.pillars].filter((p) => p.included).sort((x, y) => y.score - x.score)[0];

  if (q.includes("risk")) {
    if (risks.length === 0) return `${profile.name} has no material risk flags in the available data — the composite of ${score.composite}/100 is well supported.`;
    return `The main risk factors for ${profile.name}: ${risks.map((r) => r.label).join("; ")}. The weakest pillar is ${weakest?.label} at ${Math.round(weakest?.score ?? 0)}/100.`;
  }

  if (q.includes("approve") || q.includes("loan") || q.includes("decision")) {
    return `Based on a composite score of ${score.composite}/100 (${score.band} band), the recommended action is: ${recommendedActionFor(score.band)}. ${
      score.confidenceDiscountApplied ? "Note: a confidence discount was applied since not all four data sources were available." : ""
    }`;
  }

  if (q.includes("strength") || q.includes("good") || q.includes("best")) {
    if (strengths.length === 0) return `No standout strengths identified for ${profile.name} in the current data.`;
    return `The strongest area is ${strongest?.label} (${Math.round(strongest?.score ?? 0)}/100). Key strengths: ${strengths.map((s) => s.label).join("; ")}.`;
  }

  if (q.includes("improve") || q.includes("fastest") || q.includes("better")) {
    return `The fastest lever is ${weakest?.label} (currently ${Math.round(weakest?.score ?? 0)}/100) — it carries ${Math.round((weakest?.weight ?? 0) * 100)}% weight in the composite. ${
      score.confidenceDiscountApplied ? "Adding registered payroll (EPFO) data would also remove the current confidence discount." : ""
    }`;
  }

  return `${profile.name} scores ${score.composite}/100 (${score.band}). Top strength: ${strengths[0]?.label ?? "none flagged"}. Top risk: ${risks[0]?.label ?? "none flagged"}. Ask me about risk, approval, strengths, or how to improve the score.`;
}

export const COPILOT_STARTERS = [
  "Why is this MSME risky?",
  "Should we approve this loan?",
  "What's the biggest strength here?",
  "What would improve this score fastest?",
];
