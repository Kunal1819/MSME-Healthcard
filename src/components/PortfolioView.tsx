import { useMemo, useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { MOCK_PROFILES, NORMALIZED_INPUTS } from "../lib/mockData";
import { computeScore } from "../lib/scoring";
import type { Band } from "../lib/types";

const BAND_ORDER: Band[] = ["Poor", "Bad", "Average", "Good", "Excellent"];

export function PortfolioView({ onOpen }: { onOpen: (id: string) => void }) {
  const [sortKey, setSortKey] = useState<"name" | "score">("score");

  const rows = useMemo(
    () =>
      MOCK_PROFILES.map((p) => {
        const score = computeScore(NORMALIZED_INPUTS[p.id], p.hasEPFO);
        const topRisk = score.flags.find((f) => f.type === "risk")?.label ?? "None";
        return { profile: p, score, topRisk };
      }),
    []
  );

  const sorted = [...rows].sort((a, b) =>
    sortKey === "score" ? b.score.composite - a.score.composite : a.profile.name.localeCompare(b.profile.name)
  );

  const avgComposite = rows.reduce((s, r) => s + r.score.composite, 0) / rows.length;
  const highRiskPct =
    (rows.filter((r) => r.score.band === "Poor" || r.score.band === "Bad").length / rows.length) * 100;

  const bandData = BAND_ORDER.map((band) => ({
    band,
    count: rows.filter((r) => r.score.band === band).length,
  }));

  return (
    <div className="p-6 space-y-6 max-w-5xl mx-auto">
      <div className="grid grid-cols-3 gap-4">
        <SummaryCard label="Average Composite" value={avgComposite.toFixed(1)} suffix="/ 100" />
        <SummaryCard label="High-Risk Share" value={highRiskPct.toFixed(0)} suffix="%" />
        <SummaryCard label="Total Assessed" value={String(rows.length)} suffix="MSMEs" />
      </div>

      <div className="border border-border rounded-xl bg-white p-5">
        <p className="font-display font-semibold text-[15px] mb-4">Score Distribution by Band</p>
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={bandData}>
              <CartesianGrid stroke="#E4E6E1" vertical={false} />
              <XAxis dataKey="band" tick={{ fontSize: 12, fill: "#6B7280" }} axisLine={false} tickLine={false} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "#6B7280" }} axisLine={false} tickLine={false} />
              <Tooltip cursor={{ fill: "#EEF0EC" }} />
              <Bar dataKey="count" fill="#0E6E63" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="border border-border rounded-xl bg-white overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4">
          <p className="font-display font-semibold text-[15px]">MSME Directory</p>
          <div className="flex gap-1 text-xs">
            {(["score", "name"] as const).map((k) => (
              <button
                key={k}
                onClick={() => setSortKey(k)}
                className={
                  "px-2.5 py-1 rounded-md border " +
                  (sortKey === k ? "border-accent text-accent-dark bg-accent-soft" : "border-border text-muted")
                }
              >
                Sort by {k === "score" ? "Score" : "Name"}
              </button>
            ))}
          </div>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-muted-bg text-left text-muted text-[11px] uppercase tracking-wide">
              <th className="px-5 py-2 font-medium">MSME</th>
              <th className="px-5 py-2 font-medium">Score</th>
              <th className="px-5 py-2 font-medium">Band</th>
              <th className="px-5 py-2 font-medium">Top Risk Flag</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((r) => (
              <tr
                key={r.profile.id}
                onClick={() => onOpen(r.profile.id)}
                className="border-t border-border hover:bg-muted-bg cursor-pointer transition-colors"
              >
                <td className="px-5 py-3">
                  <div className="font-medium">{r.profile.name}</div>
                  <div className="text-xs text-muted">{r.profile.sector}</div>
                </td>
                <td className="px-5 py-3 font-mono">{r.score.composite.toFixed(1)}</td>
                <td className="px-5 py-3">{r.score.band}</td>
                <td className="px-5 py-3 text-xs text-muted">{r.topRisk}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SummaryCard({ label, value, suffix }: { label: string; value: string; suffix: string }) {
  return (
    <div className="border border-border rounded-xl bg-white p-5">
      <p className="text-[11px] uppercase tracking-wide text-muted mb-1">{label}</p>
      <p className="font-display font-semibold text-2xl">
        {value} <span className="text-sm font-body font-normal text-muted">{suffix}</span>
      </p>
    </div>
  );
}
