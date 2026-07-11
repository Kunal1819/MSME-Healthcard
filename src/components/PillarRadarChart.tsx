import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts";
import type { PillarScore } from "../lib/types";

export function PillarRadarChart({ pillars }: { pillars: PillarScore[] }) {
  const data = pillars.map((p) => ({
    label: p.label.replace(" / ", " /\n"),
    score: p.included ? Math.round(p.score) : 0,
  }));

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} outerRadius="75%">
          <PolarGrid stroke="#E4E6E1" />
          <PolarAngleAxis dataKey="label" tick={{ fontSize: 11, fill: "#6B7280" }} />
          <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
          <Radar dataKey="score" stroke="#0E6E63" fill="#0E6E63" fillOpacity={0.25} strokeWidth={2} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
