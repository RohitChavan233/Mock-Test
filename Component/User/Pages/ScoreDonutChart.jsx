import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { useTranslation } from "react-i18next";

const ScoreDonutChart = ({ attempts }) => {
  const { t } = useTranslation();
  const dark = document.documentElement.classList.contains("dark");

  if (!attempts || attempts.length === 0) {
    return (
      <p style={{ textAlign:"center", fontSize:13, fontWeight:600,
        color: dark ? "rgba(255,255,255,0.38)" : "#9ca3af", padding:"32px 0" }}>
        {t("charts.noDistribution","No data yet")}
      </p>
    );
  }

  const dist = [
    { name: t("charts.excellent","Excellent (≥80%)"), value: attempts.filter(a => a.scorePercent >= 80).length },
    { name: t("charts.good","Good (60–79%)"),         value: attempts.filter(a => a.scorePercent >= 60 && a.scorePercent < 80).length },
    { name: t("charts.needsImprovement","Needs Work (<60%)"), value: attempts.filter(a => a.scorePercent < 60).length },
  ];

  const avgScore = Math.round(
    attempts.reduce((s, a) => s + a.scorePercent, 0) / attempts.length
  );

  const FILLS   = ["url(#sdGreen)","url(#sdBlue)","url(#sdRed)"];
  const STROKES = ["#059669","#4338ca","#dc2626"];

  return (
    <div style={{ width:"100%", height:300 }}>
      <ResponsiveContainer>
        <PieChart>
          <defs>
            <linearGradient id="sdGreen" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#34d399"/><stop offset="100%" stopColor="#059669"/>
            </linearGradient>
            <linearGradient id="sdBlue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#818cf8"/><stop offset="100%" stopColor="#6366f1"/>
            </linearGradient>
            <linearGradient id="sdRed" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f87171"/><stop offset="100%" stopColor="#ef4444"/>
            </linearGradient>
          </defs>

          <Pie
            data={dist} dataKey="value" nameKey="name"
            innerRadius={75} outerRadius={120}
            paddingAngle={5} cornerRadius={12}
            startAngle={90} endAngle={-270}
          >
            {dist.map((_, i) => (
              <Cell key={i} fill={FILLS[i]} stroke={STROKES[i]} strokeWidth={1.5} />
            ))}
          </Pie>

          {/* Centre text — use explicit fill for dark/light */}
          <text x="50%" y="46%" textAnchor="middle"
            style={{ fill: dark ? "#f1f5f9" : "#111827",
              fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:900, fontSize:22 }}>
            {avgScore}%
          </text>
          <text x="50%" y="57%" textAnchor="middle"
            style={{ fill: dark ? "rgba(255,255,255,0.45)" : "#6b7280",
              fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:600, fontSize:11 }}>
            {t("charts.avgScore","Avg Score")}
          </text>

          <Tooltip
            formatter={(v, name) => [`${v} ${t("charts.attempts","attempts")}`, name]}
            contentStyle={{
              backgroundColor: dark ? "#0f0c23" : "#fff",
              border: `1.5px solid ${dark ? "rgba(99,102,241,0.3)" : "rgba(99,102,241,0.18)"}`,
              borderRadius:12, fontFamily:"'Plus Jakarta Sans',sans-serif",
              fontWeight:700, fontSize:13,
              color: dark ? "#f1f5f9" : "#111827",
              boxShadow:"0 8px 24px rgba(99,102,241,0.15)",
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ScoreDonutChart;
