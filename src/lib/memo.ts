import type { Assessment } from "./types";
import { formatINR } from "./utils";

export function openCreditMemo(a: Assessment) {
  const w = window.open("", "_blank", "width=850,height=1100");
  if (!w) return;

  const rows = a.score.pillars
    .map(
      (p) =>
        `<tr><td>${p.label}</td><td>${p.included ? Math.round(p.score) : "—"}</td><td>${
          p.included ? Math.round(p.weight * 100) + "%" : "0%"
        }</td></tr>`
    )
    .join("");

  const flags = a.score.flags
    .map((f) => `<li class="${f.type}">${f.type === "risk" ? "Risk" : "Strength"}: ${f.label}</li>`)
    .join("");

  w.document.write(`
    <html>
      <head>
        <title>Credit Memo — ${a.profile.name}</title>
        <style>
          body { font-family: 'Inter', Arial, sans-serif; color: #10161C; padding: 40px; max-width: 720px; margin: 0 auto; }
          h1 { font-size: 20px; margin-bottom: 2px; }
          .sub { color: #6B7280; font-size: 12px; margin-bottom: 24px; }
          .score { font-size: 42px; font-weight: 700; margin: 0; }
          .band { display:inline-block; padding: 3px 10px; border-radius: 999px; background:#E1F0EC; color:#0A4F47; font-size: 12px; font-weight:600; }
          table { width: 100%; border-collapse: collapse; margin: 16px 0; font-size: 13px; }
          th, td { text-align: left; padding: 8px; border-bottom: 1px solid #E4E6E1; }
          th { color: #6B7280; font-weight: 500; font-size: 11px; text-transform: uppercase; }
          ul { padding-left: 18px; font-size: 13px; }
          li.risk { color: #B5423A; }
          li.strength { color: #0E6E63; }
          .section { margin-top: 24px; }
          .footer { margin-top: 40px; font-size: 11px; color: #6B7280; border-top: 1px solid #E4E6E1; padding-top: 12px; }
          .action { font-weight: 600; }
          @media print { body { padding: 20px; } }
        </style>
      </head>
      <body>
        <h1>Credit Memo — ${a.profile.name}</h1>
        <div class="sub">${a.profile.sector} · ${a.profile.city} · Generated ${new Date().toLocaleDateString(
    "en-IN"
  )}</div>

        <p class="score">${a.score.composite.toFixed(1)}<span style="font-size:16px;font-weight:400;color:#6B7280"> / 100</span></p>
        <span class="band">${a.score.band}</span>

        <div class="section">
          <h3>Pillar Breakdown</h3>
          <table>
            <tr><th>Pillar</th><th>Score</th><th>Weight</th></tr>
            ${rows}
          </table>
        </div>

        <div class="section">
          <h3>Underwriter Narrative</h3>
          <p><strong>Strength:</strong> ${a.narrative.strength}</p>
          <p><strong>Risk:</strong> ${a.narrative.risk}</p>
          <p><strong>Recommendations:</strong></p>
          <ul>${a.narrative.recommendations.map((r) => `<li>${r}</li>`).join("")}</ul>
        </div>

        <div class="section">
          <h3>Risk & Strength Flags</h3>
          <ul>${flags}</ul>
        </div>

        <div class="section">
          <p class="action">Recommended Action: ${a.narrative.recommendedAction}</p>
        </div>

        <div class="footer">
          Data sources used: ${a.score.inputs.data_sources_available.join(", ")} ·
          ${a.score.inputs.months_of_data_available} months of data ·
          Avg monthly revenue: ${formatINR(a.score.inputs.monthly_revenue)}
        </div>

        <script>window.onload = () => window.print();</script>
      </body>
    </html>
  `);
  w.document.close();
}
