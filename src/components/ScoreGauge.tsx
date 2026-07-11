import type { Band } from "../lib/types";

const BAND_COLORS: Record<Band, string> = {
  Poor: "#B5423A",
  Bad: "#C77A1F",
  Average: "#B99A1F",
  Good: "#4C8C5C",
  Excellent: "#0E6E63",
};

export function ScoreGauge({ score, band }: { score: number; band: Band }) {
  const size = 220;
  const stroke = 16;
  const r = (size - stroke) / 2;
  const cx = size / 2;
  const cy = size / 2;
  const startAngle = -220;
  const sweep = 260; // total arc degrees
  const segments: { band: Band; from: number; to: number }[] = [
    { band: "Poor", from: 0, to: 20 },
    { band: "Bad", from: 20, to: 40 },
    { band: "Average", from: 40, to: 60 },
    { band: "Good", from: 60, to: 80 },
    { band: "Excellent", from: 80, to: 100 },
  ];

  const polarToCartesian = (angleDeg: number) => {
    const angleRad = (angleDeg * Math.PI) / 180;
    return { x: cx + r * Math.cos(angleRad), y: cy + r * Math.sin(angleRad) };
  };

  const arcPath = (fromPct: number, toPct: number) => {
    const a1 = startAngle + (fromPct / 100) * sweep;
    const a2 = startAngle + (toPct / 100) * sweep;
    const p1 = polarToCartesian(a1);
    const p2 = polarToCartesian(a2);
    const largeArc = a2 - a1 > 180 ? 1 : 0;
    return `M ${p1.x} ${p1.y} A ${r} ${r} 0 ${largeArc} 1 ${p2.x} ${p2.y}`;
  };

  const needleAngle = startAngle + (score / 100) * sweep;
  const needleTip = polarToCartesian(needleAngle);
  const needleBase1 = polarToCartesian(needleAngle - 90);
  const needleBase2 = polarToCartesian(needleAngle + 90);
  const needleLen = 0.72;

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size * 0.82} viewBox={`0 0 ${size} ${size * 0.9}`}>
        {segments.map((s) => (
          <path
            key={s.band}
            d={arcPath(s.from, s.to)}
            fill="none"
            stroke={BAND_COLORS[s.band]}
            strokeWidth={stroke}
            strokeLinecap="butt"
            opacity={s.band === band ? 1 : 0.22}
          />
        ))}
        <line
          x1={cx}
          y1={cy}
          x2={cx + (needleTip.x - cx) * needleLen}
          y2={cy + (needleTip.y - cy) * needleLen}
          stroke="#10161C"
          strokeWidth={3}
          strokeLinecap="round"
        />
        <circle cx={cx} cy={cy} r={6} fill="#10161C" />
        <text
          x={cx}
          y={cy + r * 0.55}
          textAnchor="middle"
          className="font-display"
          fontSize="40"
          fontWeight="700"
          fill="#10161C"
        >
          {score.toFixed(1)}
        </text>
        <text x={cx} y={cy + r * 0.55 + 22} textAnchor="middle" fontSize="12" fill="#6B7280">
          / 100
        </text>
      </svg>
      <div
        className="mt-1 px-3 py-1 rounded-full text-xs font-medium"
        style={{ background: `${BAND_COLORS[band]}1A`, color: BAND_COLORS[band] }}
      >
        {band}
      </div>
    </div>
  );
}
