import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../../Api/axios";
import { useTranslation } from "react-i18next";

const Result = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();

  const state = location.state || {};
  const { total=0, correct=0, wrong=0, weakTopics=[], aiRecommendation="", attemptId=null } = state;
  const [aiText, setAiText] = useState(aiRecommendation);

  const percentage = total > 0 ? ((correct / total) * 100).toFixed(1) : 0;
  const pct = Number(percentage);
  const isPass = pct >= 40;
  const scoreColor = pct >= 80 ? "#10b981" : pct >= 60 ? "#f59e0b" : pct >= 40 ? "#6366f1" : "#ef4444";

  /* Poll AI result */
  useEffect(() => {
    if (!attemptId) return;
    let stopped = false;
    const interval = setInterval(async () => {
      try {
        const res = await api.get(`/user/test/ai-result?attemptId=${attemptId}`);
        if (!stopped && res.data?.aiRecommendation?.trim()) {
          setAiText(res.data.aiRecommendation);
          clearInterval(interval);
        }
      } catch {}
    }, 3000);
    return () => { stopped = true; clearInterval(interval); };
  }, [attemptId]);

  if (!location.state) {
    return (
      <div style={{ height:"100vh", display:"flex", alignItems:"center", justifyContent:"center",
        fontFamily:"'Plus Jakarta Sans',sans-serif", fontSize:16 }}>
        {t("result.noResult","No result to display")}
      </div>
    );
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');
        @keyframes orbF{0%,100%{transform:translateY(0)}50%{transform:translateY(-40px)}}
        @keyframes rpIn{from{opacity:0;transform:scale(.92) translateY(20px)}to{opacity:1;transform:scale(1) translateY(0)}}
        @keyframes ringIn{from{transform:scale(0) rotate(-180deg)}to{transform:scale(1) rotate(0)}}
        @keyframes banIn{from{opacity:0;transform:scale(.95)}to{opacity:1;transform:scale(1)}}
        @keyframes spin{to{transform:rotate(360deg)}}

        .rp-root{
          font-family:'Plus Jakarta Sans',sans-serif;
          min-height:100vh;background:#0d0b1e;
          display:flex;align-items:center;justify-content:center;
          padding:24px;position:relative;overflow:hidden;
        }
        /* Allow light mode styles too — result page is always dark themed */
        .rp-orb{position:fixed;border-radius:50%;pointer-events:none;filter:blur(110px);z-index:0;}
        .rp-o1{width:450px;height:450px;background:rgba(99,102,241,0.18);top:-120px;left:-80px;animation:orbF 16s ease-in-out infinite;}
        .rp-o2{width:380px;height:380px;background:rgba(52,211,153,0.14);bottom:-80px;right:-80px;animation:orbF 20s ease-in-out infinite 4s;}

        .rp-card{
          position:relative;z-index:10;width:100%;max-width:520px;
          background:rgba(15,12,35,0.88);backdrop-filter:blur(28px);
          border:1.5px solid rgba(255,255,255,0.09);border-radius:24px;padding:32px 28px;
          box-shadow:0 24px 64px rgba(0,0,0,0.55),inset 0 1px 0 rgba(255,255,255,0.05);
          display:flex;flex-direction:column;gap:20px;
          animation:rpIn .5s cubic-bezier(.34,1.56,.64,1);
        }

        /* Score ring */
        .rp-ring-row{display:flex;flex-direction:column;align-items:center;gap:12px;}
        .rp-ring{width:110px;height:110px;border-radius:50%;position:relative;display:flex;align-items:center;justify-content:center;animation:ringIn .8s ease;}
        .rp-ring-inner{position:absolute;inset:10px;border-radius:50%;background:rgba(15,12,35,0.90);}
        .rp-ring-txt{position:relative;z-index:1;text-align:center;}
        .rp-score-big{display:block;font-size:22px;font-weight:900;letter-spacing:-.02em;}
        .rp-score-lbl{display:block;font-size:9px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:rgba(255,255,255,0.38);margin-top:1px;}
        .rp-title{font-size:20px;font-weight:800;letter-spacing:-.02em;color:#f8fafc;}

        /* Stats grid */
        .rp-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;}
        .rp-stat{border-radius:14px;padding:14px;text-align:center;}
        .rp-stat-lbl{font-size:11px;font-weight:600;color:rgba(255,255,255,0.42);margin-bottom:6px;}
        .rp-stat-val{font-size:22px;font-weight:900;letter-spacing:-.02em;}

        /* Pass/fail banner */
        .rp-banner{border-radius:12px;padding:13px 16px;font-size:14px;font-weight:700;display:flex;align-items:center;gap:8px;justify-content:center;animation:banIn .4s ease .2s both;}

        /* Weak topics */
        .rp-stitle{font-size:13.5px;font-weight:700;color:rgba(255,255,255,0.72);}
        .rp-no-weak{font-size:13px;color:#34d399;font-weight:600;padding:10px 14px;background:rgba(16,185,129,0.10);border-radius:10px;}
        .rp-weak-list{list-style:none;display:flex;flex-direction:column;gap:7px;margin-top:6px;}
        .rp-weak-item{font-size:13px;font-weight:500;color:rgba(255,255,255,0.68);padding:9px 14px;border-radius:10px;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.18);}

        /* AI box */
        .rp-ai{background:linear-gradient(135deg,rgba(99,102,241,0.10),rgba(168,85,247,0.07));border:1.5px solid rgba(99,102,241,0.22);border-radius:16px;padding:16px;}
        .rp-ai-hdr{display:flex;align-items:center;gap:8px;margin-bottom:10px;}
        .rp-ai-ico{width:30px;height:30px;border-radius:8px;flex-shrink:0;font-size:16px;background:rgba(99,102,241,0.15);border:1px solid rgba(99,102,241,0.25);display:flex;align-items:center;justify-content:center;}
        .rp-ai-title{font-size:13px;font-weight:700;color:#f1f5f9;flex:1;}
        .rp-spinner{width:14px;height:14px;border-radius:50%;border:2px solid rgba(255,255,255,0.18);border-top-color:#818cf8;animation:spin .7s linear infinite;}
        .rp-ai-text{font-size:13px;line-height:1.65;color:rgba(255,255,255,0.62);}

        /* Actions */
        .rp-actions{display:flex;justify-content:center;gap:12px;}
        .rp-btn-back{padding:11px 22px;border-radius:12px;font-size:13.5px;font-weight:600;background:rgba(255,255,255,0.07);color:rgba(255,255,255,0.65);border:1.5px solid rgba(255,255,255,0.12);cursor:pointer;transition:all .2s;font-family:'Plus Jakarta Sans',sans-serif;}
        .rp-btn-back:hover{background:rgba(255,255,255,0.12);color:#f1f5f9;transform:translateY(-2px);}
        .rp-btn-retry{padding:11px 22px;border-radius:12px;font-size:13.5px;font-weight:700;background:linear-gradient(135deg,#6366f1,#34d399);color:#fff;border:none;cursor:pointer;box-shadow:0 4px 18px rgba(99,102,241,0.40);transition:all .2s;font-family:'Plus Jakarta Sans',sans-serif;}
        .rp-btn-retry:hover{transform:translateY(-2px);filter:brightness(1.1);box-shadow:0 8px 28px rgba(99,102,241,0.50);}
      `}</style>

      <div className="rp-root">
        <div className="rp-orb rp-o1" />
        <div className="rp-orb rp-o2" />

        <div className="rp-card">
          {/* Score ring */}
          <div className="rp-ring-row">
            <div className="rp-ring"
              style={{ background: `conic-gradient(${scoreColor} ${pct}%, rgba(255,255,255,0.07) 0%)` }}>
              <div className="rp-ring-inner" />
              <div className="rp-ring-txt">
                <span className="rp-score-big" style={{ color: scoreColor }}>{percentage}%</span>
                <span className="rp-score-lbl">{t("result.score","Score")}</span>
              </div>
            </div>
            <h2 className="rp-title">{t("result.title","Your Result")}</h2>
          </div>

          {/* Stats */}
          <div className="rp-grid">
            {[
              { l: t("result.total","Total"),   v: total,       c: "#f1f5f9", bg: "rgba(255,255,255,0.05)", br: "rgba(255,255,255,0.08)" },
              { l: t("result.correct","Correct"),v: correct,    c: "#34d399", bg: "rgba(16,185,129,0.10)",  br: "rgba(16,185,129,0.25)"  },
              { l: t("result.wrong","Wrong"),    v: wrong,       c: "#f87171", bg: "rgba(239,68,68,0.10)",  br: "rgba(239,68,68,0.25)"   },
              { l: t("result.score","Score"),    v: `${percentage}%`, c: scoreColor, bg: `${scoreColor}12`, br: `${scoreColor}30` },
            ].map((s, i) => (
              <div key={i} className="rp-stat" style={{ background: s.bg, border: `1.5px solid ${s.br}` }}>
                <p className="rp-stat-lbl">{s.l}</p>
                <p className="rp-stat-val" style={{ color: s.c }}>{s.v}</p>
              </div>
            ))}
          </div>

          {/* Pass/fail */}
          <div className="rp-banner"
            style={isPass
              ? { background: "rgba(16,185,129,0.10)", border: "1.5px solid rgba(16,185,129,0.30)", color: "#34d399" }
              : { background: "rgba(239,68,68,0.10)",  border: "1.5px solid rgba(239,68,68,0.30)",  color: "#f87171" }
            }>
            {isPass ? `🎉 ${t("result.pass","Passed!")}` : `📚 ${t("result.needsImprovement","Needs Improvement")}`}
          </div>

          {/* Weak topics */}
          <div>
            <h3 className="rp-stitle">{t("result.weakTopics","Weak Topics")}</h3>
            {weakTopics.length === 0
              ? <p className="rp-no-weak" style={{ marginTop: 8 }}>✅ {t("result.noWeakTopics","No weak topics — great job!")}</p>
              : <ul className="rp-weak-list">{weakTopics.map((tp, i) => <li key={i} className="rp-weak-item">⚠️ {tp}</li>)}</ul>
            }
          </div>

          {/* AI recommendation */}
          <div className="rp-ai">
            <div className="rp-ai-hdr">
              <span className="rp-ai-ico">🤖</span>
              <h3 className="rp-ai-title">{t("result.aiRecommendation","AI Recommendation")}</h3>
              {!aiText && <span className="rp-spinner" />}
            </div>
            <p className="rp-ai-text">{aiText || t("result.aiGenerating","Generating personalised recommendations…")}</p>
          </div>

          {/* Actions */}
          <div className="rp-actions">
            <button onClick={() => navigate(-1)} className="rp-btn-back">← {t("common.back","Back")}</button>
            <button onClick={() => navigate("/")} className="rp-btn-retry">🔄 {t("result.retry","Try Again")}</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Result;
