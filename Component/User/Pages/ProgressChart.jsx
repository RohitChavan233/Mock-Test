import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useTranslation } from "react-i18next";

const ProgressChart = ({ data }) => {
  const { t } = useTranslation();
  /* Read theme at render time — re-renders when parent re-renders */
  const dark = document.documentElement.classList.contains("dark");

  if (!data || data.length === 0) {
    return (
      <p style={{ textAlign:"center", fontSize:13, fontWeight:600,
        color: dark ? "rgba(255,255,255,0.38)" : "#9ca3af", padding:"32px 0" }}>
        {t("charts.noData","No data yet")}
      </p>
    );
  }

  return (
    <div style={{ width:"100%", height:300 }}>
      <ResponsiveContainer>
        <LineChart data={data} margin={{ top:8, right:12, bottom:0, left:-10 }}>
          <defs>
            <linearGradient id="pcLineGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%"   stopColor="#6366f1" />
              <stop offset="100%" stopColor="#34d399" />
            </linearGradient>
          </defs>

          <CartesianGrid
            strokeDasharray="3 3"
            stroke={dark ? "rgba(255,255,255,0.06)" : "rgba(99,102,241,0.08)"}
          />

          <XAxis
            dataKey="date"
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
            formatter={v => [`${v}%`, t("charts.score","Score")]}
            contentStyle={{
              backgroundColor: dark ? "#0f0c23" : "#fff",
              border: `1.5px solid ${dark ? "rgba(99,102,241,0.3)" : "rgba(99,102,241,0.18)"}`,
              borderRadius:12, fontFamily:"'Plus Jakarta Sans',sans-serif",
              fontWeight:700, fontSize:13,
              color: dark ? "#f1f5f9" : "#111827",
              boxShadow:"0 8px 24px rgba(99,102,241,0.15)",
            }}
            labelStyle={{ color: dark ? "rgba(255,255,255,0.55)" : "#6b7280", fontWeight:600 }}
            cursor={{ stroke:"rgba(99,102,241,0.25)", strokeWidth:1.5, strokeDasharray:"4 4" }}
          />

          <Line
            type="monotone" dataKey="score"
            stroke="url(#pcLineGrad)" strokeWidth={3}
            dot={{ r:5, fill:"#6366f1", strokeWidth:2, stroke:"#fff" }}
            activeDot={{ r:8, fill:"#34d399", strokeWidth:2, stroke:"#fff" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ProgressChart;
