import { TrendingUp, TrendingDown, Sparkles } from "lucide-react";
import type { Assessment } from "../lib/types";

export function PillarTable({ a }: { a: Assessment }) {
  return (
    <div className="border border-border rounded-xl overflow-hidden bg-white">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-muted-bg text-left text-muted text-[11px] uppercase tracking-wide">
            <th className="px-4 py-2 font-medium">Pillar</th>
            <th className="px-4 py-2 font-medium">Score</th>
            <th className="px-4 py-2 font-medium">Weight</th>
          </tr>
        </thead>
        <tbody>
          {a.score.pillars.map((p) => (
            <tr key={p.key} className="border-t border-border">
              <td className="px-4 py-2.5">
                {p.label}
                {!p.included && <span className="ml-2 text-[11px] text-muted">(no data — excluded)</span>}
              </td>
              <td className="px-4 py-2.5 font-mono">{p.included ? Math.round(p.score) : "—"}</td>
              <td className="px-4 py-2.5 font-mono text-muted">
                {p.included ? `${Math.round(p.weight * 100)}%` : "0%"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function NarrativeCard({ a }: { a: Assessment }) {
  return (
    <div className="border border-border rounded-xl bg-white p-5 space-y-4">
      <div className="flex items-center gap-2 text-ink font-display font-semibold text-[15px]">
        <Sparkles size={16} className="text-accent" />
        Underwriter Narrative
      </div>
      <div className="flex gap-3">
        <TrendingUp size={18} className="text-accent shrink-0 mt-0.5" />
        <p className="text-sm text-ink"><span className="font-medium">Strength:</span> {a.narrative.strength}</p>
      </div>
      <div className="flex gap-3">
        <TrendingDown size={18} className="text-rose shrink-0 mt-0.5" />
        <p className="text-sm text-ink"><span className="font-medium">Risk:</span> {a.narrative.risk}</p>
      </div>
      <div className="pt-2 border-t border-border">
        <p className="text-[11px] uppercase tracking-wide text-muted mb-2">Recommendations</p>
        <ul className="space-y-1.5">
          {a.narrative.recommendations.map((r, i) => (
            <li key={i} className="text-sm text-ink flex gap-2">
              <span className="text-accent">•</span> {r}
            </li>
          ))}
        </ul>
      </div>
      <div className="pt-3 border-t border-border flex items-center justify-between">
        <span className="text-[11px] uppercase tracking-wide text-muted">Recommended action</span>
        <span className="text-sm font-medium text-accent-dark bg-accent-soft px-2.5 py-1 rounded-md">
          {a.narrative.recommendedAction}
        </span>
      </div>
    </div>
  );
}

export function FlagsList({ a }: { a: Assessment }) {
  return (
    <div className="border border-border rounded-xl bg-white p-5">
      <p className="font-display font-semibold text-[15px] mb-3">Risk & Strength Flags</p>
      <div className="space-y-2">
        {a.score.flags.map((f, i) => (
          <div
            key={i}
            className={
              "text-sm px-3 py-2 rounded-lg flex items-center gap-2 " +
              (f.type === "risk" ? "bg-rose-soft text-rose" : "bg-accent-soft text-accent-dark")
            }
          >
            {f.type === "risk" ? <TrendingDown size={14} /> : <TrendingUp size={14} />}
            {f.label}
          </div>
        ))}
      </div>
    </div>
  );
}
