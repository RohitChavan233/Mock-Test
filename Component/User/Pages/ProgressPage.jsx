import { useEffect, useState } from "react";
import api from "../../Api/axios";
import { useTranslation } from "react-i18next";
import UserLayout from "../UserLayout";
import ProgressChart from "./ProgressChart";
import TopicWiseChart from "./TopicWiseChart";
import ScoreDonutChart from "./ScoreDonutChart";

const ProgressPage = () => {
  const { t } = useTranslation();
  const [attemptsRaw, setAttemptsRaw] = useState([]);

  useEffect(() => {
    api.get("/user/test/attempts")
      .then(res => setAttemptsRaw(res.data))
      .catch(() => {});
  }, []);

  const totalAttempts = attemptsRaw.length;
  const avgScore = totalAttempts === 0 ? 0
    : Math.round(attemptsRaw.reduce((s, a) => s + a.scorePercent, 0) / totalAttempts);
  const bestScore = totalAttempts === 0 ? 0
    : Math.max(...attemptsRaw.map(a => a.scorePercent));

  const progressData = attemptsRaw.map(a => ({
    date: new Date(a.attemptedAt).toLocaleDateString(),
    score: a.scorePercent
  }));

  const topicMap = {};
  attemptsRaw.forEach(a => {
    if (!topicMap[a.topic]) topicMap[a.topic] = { total: 0, count: 0 };
    topicMap[a.topic].total += a.scorePercent;
    topicMap[a.topic].count++;
  });
  const topicWiseData = Object.entries(topicMap).map(([topic, val]) => ({
    topic, avgScore: Math.round(val.total / val.count)
  }));

  const STATS = [
    { label: t("progress.attempts","Total Attempts"),   value: totalAttempts, suffix: "",  color: "#6366f1", glow: "rgba(99,102,241,.28)",  icon: "🎯" },
    { label: t("progress.averageScore","Avg Score"),    value: avgScore,       suffix: "%", color: "#3b82f6", glow: "rgba(59,130,246,.28)",  icon: "📊" },
    { label: t("progress.bestScore","Best Score"),      value: bestScore,      suffix: "%", color: "#10b981", glow: "rgba(16,185,129,.28)",  icon: "🏆" },
  ];

  return (
    <UserLayout>
      <>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');

          .pp-title{
            font-family:'Plus Jakarta Sans',sans-serif;
            font-size:22px;font-weight:800;letter-spacing:-.02em;
            color:#111827;margin-bottom:20px;position:relative;display:inline-block;animation:ppTi .4s ease;
          }
          @keyframes ppTi{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}
          .pp-title::after{content:'';position:absolute;bottom:-4px;left:0;width:36px;height:3px;border-radius:2px;background:linear-gradient(90deg,#6366f1,#34d399);}
          html.dark .pp-title{color:#f1f5f9;}

          .pp-wrap{font-family:'Plus Jakarta Sans',sans-serif;display:flex;flex-direction:column;gap:20px;}

          /* Stats row */
          .pp-stats{display:grid;grid-template-columns:repeat(1,1fr);gap:14px;}
          @media(min-width:600px){.pp-stats{grid-template-columns:repeat(3,1fr);}}

          .pp-stat{
            background:#fff;border:1.5px solid rgba(99,102,241,0.10);
            border-radius:18px;padding:20px;text-align:center;
            display:flex;flex-direction:column;align-items:center;gap:10px;
            transition:all .25s;box-shadow:0 2px 12px rgba(99,102,241,0.05);
            animation:ppSt .4s ease both;cursor:default;
          }
          @keyframes ppSt{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
          .pp-stat:hover{transform:translateY(-4px);}
          html.dark .pp-stat{background:rgba(255,255,255,0.04);border-color:rgba(255,255,255,0.07);}
          html.dark .pp-stat:hover{background:rgba(255,255,255,0.07);}

          .pp-stat-ico{width:46px;height:46px;border-radius:13px;font-size:22px;display:flex;align-items:center;justify-content:center;transition:transform .2s;}
          .pp-stat:hover .pp-stat-ico{transform:scale(1.12) rotate(-5deg);}
          .pp-stat-lbl{font-size:12px;font-weight:600;color:#9ca3af;}
          html.dark .pp-stat-lbl{color:rgba(255,255,255,0.40);}
          .pp-stat-val{font-size:30px;font-weight:900;letter-spacing:-.03em;}

          /* Chart cards */
          .pp-chart{
            background:#fff;border:1.5px solid rgba(99,102,241,0.10);
            border-radius:18px;padding:20px 22px;
            box-shadow:0 2px 16px rgba(99,102,241,0.06);
            animation:ppCh .4s ease both;
          }
          @keyframes ppCh{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
          html.dark .pp-chart{background:rgba(255,255,255,0.04);border-color:rgba(255,255,255,0.08);box-shadow:0 2px 16px rgba(0,0,0,0.3);}

          .pp-ch-hdr{display:flex;align-items:center;gap:10px;margin-bottom:18px;}
          .pp-ch-ico{width:34px;height:34px;border-radius:10px;font-size:17px;flex-shrink:0;display:flex;align-items:center;justify-content:center;}
          .pp-ch-title{font-size:15px;font-weight:700;color:#111827;}
          html.dark .pp-ch-title{color:#f1f5f9;}
        `}</style>

        <div className="pp-wrap">
          <h2 className="pp-title">{t("progress.title","Progress")}</h2>

          {/* Stat cards */}
          <div className="pp-stats">
            {STATS.map((s, i) => (
              <div key={i} className="pp-stat"
                style={{ animationDelay: `${i * .1}s` }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = s.color; e.currentTarget.style.boxShadow = `0 8px 28px ${s.glow}`; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = ""; e.currentTarget.style.boxShadow = ""; }}
              >
                <div className="pp-stat-ico" style={{ background: `${s.color}15`, border: `1px solid ${s.color}28` }}>{s.icon}</div>
                <p className="pp-stat-lbl">{s.label}</p>
                <p className="pp-stat-val" style={{ color: s.color }}>{s.value}{s.suffix}</p>
              </div>
            ))}
          </div>

          {/* Score over time */}
          <div className="pp-chart">
            <div className="pp-ch-hdr">
              <span className="pp-ch-ico" style={{ background: "rgba(99,102,241,0.12)", border: "1px solid rgba(99,102,241,0.20)" }}>📈</span>
              <h3 className="pp-ch-title">{t("progress.scoreOverTime","Score Over Time")}</h3>
            </div>
            <ProgressChart data={progressData} />
          </div>

          {/* Score distribution */}
          <div className="pp-chart">
            <div className="pp-ch-hdr">
              <span className="pp-ch-ico" style={{ background: "rgba(168,85,247,0.12)", border: "1px solid rgba(168,85,247,0.20)" }}>🍩</span>
              <h3 className="pp-ch-title">{t("progress.scoreDistribution","Score Distribution")}</h3>
            </div>
            <ScoreDonutChart attempts={attemptsRaw} />
          </div>

          {/* Topic-wise */}
          <div className="pp-chart">
            <div className="pp-ch-hdr">
              <span className="pp-ch-ico" style={{ background: "rgba(16,185,129,0.12)", border: "1px solid rgba(16,185,129,0.20)" }}>📊</span>
              <h3 className="pp-ch-title">{t("progress.topicWise","Topic-wise Performance")}</h3>
            </div>
            <TopicWiseChart data={topicWiseData} />
          </div>
        </div>
      </>
    </UserLayout>
  );
};

export default ProgressPage;
