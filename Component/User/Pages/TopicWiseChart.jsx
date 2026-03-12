import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { useTranslation } from "react-i18next";

const barColor = (score) =>
  score >= 80 ? "#10b981" : score >= 60 ? "#f59e0b" : "#ef4444";

const TopicWiseChart = ({ data }) => {
  const { t } = useTranslation();
  const dark = document.documentElement.classList.contains("dark");

  if (!data || data.length === 0) {
    return (
      <p style={{ textAlign:"center", fontSize:13, fontWeight:600,
        color: dark ? "rgba(255,255,255,0.38)" : "#9ca3af", padding:"32px 0" }}>
        {t("charts.noTopicData","No topic data yet")}
      </p>
    );
  }

  const sorted = [...data].sort((a,b) => a.avgScore - b.avgScore);

  return (
    <div style={{ width:"100%", height:300 }}>
      <ResponsiveContainer>
        <BarChart data={sorted} margin={{ top:8, right:12, bottom:0, left:-10 }}>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke={dark ? "rgba(255,255,255,0.06)" : "rgba(99,102,241,0.08)"}
          />
          <XAxis
            dataKey="topic"
            tick={{ fill: dark ? "rgba(255,255,255,0.50)" : "#6b7280", fontSize:11,
              fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:600 }}
            axisLine={{ stroke: dark ? "rgba(255,255,255,0.08)" : "rgba(99,102,241,0.10)" }}
            tickLine={false}
          />
          <YAxis
            domain={[0,100]}
            tick={{ fill: dark ? "rgba(255,255,255,0.50)" : "#6b7280", fontSize:11,
              fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:600 }}
            axisLine={{ stroke: dark ? "rgba(255,255,255,0.08)" : "rgba(99,102,241,0.10)" }}
            tickLine={false}
          />
          <Tooltip
            formatter={v => [`${v}%`, t("charts.avgScore","Avg Score")]}
            contentStyle={{
              backgroundColor: dark ? "#0f0c23" : "#fff",
              border: `1.5px solid ${dark ? "rgba(52,211,153,0.3)" : "rgba(52,211,153,0.22)"}`,
              borderRadius:12, fontFamily:"'Plus Jakarta Sans',sans-serif",
              fontWeight:700, fontSize:13,
              color: dark ? "#f1f5f9" : "#111827",
              boxShadow:"0 8px 24px rgba(16,185,129,0.15)",
            }}
            labelStyle={{ color: dark ? "rgba(255,255,255,0.55)" : "#6b7280", fontWeight:600 }}
            cursor={{ fill: dark ? "rgba(255,255,255,0.04)" : "rgba(99,102,241,0.05)" }}
          />
          <Bar dataKey="avgScore" radius={[10,10,0,0]} barSize={40} animationDuration={700}>
            {sorted.map((d,i) => (
              <Cell key={i} fill={barColor(d.avgScore)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TopicWiseChart;
