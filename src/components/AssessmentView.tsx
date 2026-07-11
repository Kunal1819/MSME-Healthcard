import { useMemo, useState } from "react";
import { FileDown, Play } from "lucide-react";
import { MOCK_PROFILES, NORMALIZED_INPUTS } from "../lib/mockData";
import { computeScore, generateNarrative } from "../lib/scoring";
import type { Assessment } from "../lib/types";
import { ScoreGauge } from "./ScoreGauge";
import { PillarRadarChart } from "./PillarRadarChart";
import { PillarTable, NarrativeCard, FlagsList } from "./NarrativeCard";
import { OcenPanel } from "./OcenPanel";
import { WhatIfSimulator } from "./WhatIfSimulator";
import { ChatPanel } from "./ChatPanel";
import { openCreditMemo } from "../lib/memo";
import { cn } from "../lib/utils";

export function AssessmentView({
  selectedId,
  onSelect,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [loading, setLoading] = useState(false);

  const profile = useMemo(() => MOCK_PROFILES.find((p) => p.id === selectedId)!, [selectedId]);

  const runAssessment = () => {
    setLoading(true);
    // simulated pipeline latency for a realistic "processing" feel
    setTimeout(() => {
      const score = computeScore(NORMALIZED_INPUTS[profile.id], profile.hasEPFO);
      const narrative = generateNarrative(score);
      setAssessment({ profile, score, narrative });
      setLoading(false);
    }, 450);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div className="border border-border rounded-xl bg-white p-5">
        <p className="text-[11px] uppercase tracking-wide text-muted mb-3">Select MSME Profile</p>
        <div className="grid grid-cols-3 gap-3">
          {MOCK_PROFILES.map((p) => (
            <button
              key={p.id}
              onClick={() => {
                onSelect(p.id);
                setAssessment(null);
              }}
              className={cn(
                "text-left border rounded-lg p-3.5 transition-colors",
                p.id === selectedId
                  ? "border-accent bg-accent-soft"
                  : "border-border hover:bg-muted-bg"
              )}
            >
              <div className="font-medium text-sm">{p.name}</div>
              <div className="text-xs text-muted mt-0.5">{p.sector}</div>
              <div className="text-[11px] text-muted mt-1.5">{p.story}</div>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 mt-4">
          <button
            onClick={runAssessment}
            disabled={loading}
            className="flex items-center gap-2 bg-accent text-white text-sm font-medium px-4 py-2.5 rounded-lg hover:bg-accent-dark transition-colors disabled:opacity-60"
          >
            <Play size={15} />
            {loading ? "Running assessment…" : "Run Assessment"}
          </button>
          {assessment && (
            <button
              onClick={() => openCreditMemo(assessment)}
              className="flex items-center gap-2 border border-border text-sm font-medium px-4 py-2.5 rounded-lg hover:bg-muted-bg transition-colors"
            >
              <FileDown size={15} />
              Download Credit Memo
            </button>
          )}
        </div>
      </div>

      {assessment && (
        <>
          <div className="grid grid-cols-2 gap-6">
            <div className="border border-border rounded-xl bg-white p-5 flex flex-col items-center justify-center">
              <p className="text-[11px] uppercase tracking-wide text-muted self-start mb-2">
                Composite Financial Health Score
              </p>
              <ScoreGauge score={assessment.score.composite} band={assessment.score.band} />
            </div>
            <div className="border border-border rounded-xl bg-white p-5">
              <p className="text-[11px] uppercase tracking-wide text-muted mb-2">Pillar Radar</p>
              <PillarRadarChart pillars={assessment.score.pillars} />
            </div>
          </div>

          <PillarTable a={assessment} />

          <div className="grid grid-cols-2 gap-6">
            <NarrativeCard a={assessment} />
            <FlagsList a={assessment} />
          </div>

          <ChatPanel a={assessment} />
          <WhatIfSimulator a={assessment} />
          <OcenPanel a={assessment} />
        </>
      )}
    </div>
  );
}
