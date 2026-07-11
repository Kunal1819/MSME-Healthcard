import { useMemo, useState } from "react";
import type { Assessment, NormalizedInputs } from "../lib/types";
import { computeScore } from "../lib/scoring";
import { formatINR } from "../lib/utils";

const SLIDERS: {
  key: keyof NormalizedInputs;
  label: string;
  min: number;
  max: number;
  step: number;
  format: (v: number) => string;
}[] = [
  { key: "monthly_revenue", label: "Monthly Revenue", min: 50000, max: 3000000, step: 10000, format: formatINR },
  { key: "revenue_variance_pct", label: "Revenue Variance", min: 0, max: 60, step: 1, format: (v) => `${v}%` },
  { key: "filing_regularity_pct", label: "GST Filing Regularity", min: 0, max: 100, step: 1, format: (v) => `${v}%` },
  { key: "avg_bank_balance", label: "Avg Bank Balance", min: 0, max: 1000000, step: 5000, format: formatINR },
  { key: "bounced_payment_count", label: "Bounced Payments", min: 0, max: 20, step: 1, format: (v) => `${v}` },
  { key: "payroll_headcount_trend_pct", label: "Payroll Headcount Trend", min: -40, max: 40, step: 1, format: (v) => `${v > 0 ? "+" : ""}${v}%` },
];

export function WhatIfSimulator({ a }: { a: Assessment }) {
  const [overrides, setOverrides] = useState<NormalizedInputs>(a.score.inputs);

  const simulated = useMemo(
    () => computeScore(overrides, a.profile.hasEPFO),
    [overrides, a.profile.hasEPFO]
  );

  const delta = Math.round((simulated.composite - a.score.composite) * 10) / 10;

  const reset = () => setOverrides(a.score.inputs);

  return (
    <div className="border border-border rounded-xl bg-white p-5">
      <div className="flex items-center justify-between mb-4">
        <p className="font-display font-semibold text-[15px]">What-If Scenario Simulator</p>
        <button onClick={reset} className="text-xs text-muted hover:text-ink underline">
          Reset
        </button>
      </div>

      <div className="flex items-center gap-3 mb-5 p-3 rounded-lg bg-muted-bg">
        <div>
          <p className="text-[11px] text-muted uppercase tracking-wide">Simulated composite</p>
          <p className="text-2xl font-display font-semibold">
            {simulated.composite.toFixed(1)}{" "}
            <span className="text-sm font-body text-muted font-normal">({simulated.band})</span>
          </p>
        </div>
        <div
          className={
            "ml-auto text-sm font-mono px-2.5 py-1 rounded-md " +
            (delta > 0
              ? "bg-accent-soft text-accent-dark"
              : delta < 0
              ? "bg-rose-soft text-rose"
              : "bg-white text-muted border border-border")
          }
        >
          {delta > 0 ? "+" : ""}
          {delta}
        </div>
      </div>

      <div className="space-y-4">
        {SLIDERS.map((s) => (
          <div key={s.key}>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-muted">{s.label}</span>
              <span className="font-mono text-ink">{s.format(overrides[s.key] as number)}</span>
            </div>
            <input
              type="range"
              min={s.min}
              max={s.max}
              step={s.step}
              value={overrides[s.key] as number}
              onChange={(e) =>
                setOverrides((prev) => ({ ...prev, [s.key]: Number(e.target.value) }))
              }
              className="w-full accent-[#0E6E63]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
