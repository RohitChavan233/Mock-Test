import { useNavigate } from "react-router-dom";
import { Layers, ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";

const SubjectCard = ({ subject }) => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');

        .sc-card {
          font-family: 'Plus Jakarta Sans', sans-serif;
          position: relative; overflow: hidden;
          background: #fff; border: 1.5px solid rgba(168,85,247,0.11);
          border-radius: 18px; padding: 20px; cursor: pointer;
          display: flex; flex-direction: column; gap: 16px;
          transition: all .25s cubic-bezier(.4,0,.2,1);
          box-shadow: 0 2px 12px rgba(168,85,247,0.06);
          animation: scIn .4s ease both;
        }
        @keyframes scIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
        .sc-card:hover { transform:translateY(-5px);border-color:rgba(168,85,247,0.38);box-shadow:0 10px 36px rgba(168,85,247,0.16); }
        html.dark .sc-card { background:rgba(255,255,255,0.04);border-color:rgba(255,255,255,0.08);box-shadow:0 2px 16px rgba(0,0,0,0.3); }
        html.dark .sc-card:hover { background:rgba(255,255,255,0.07);border-color:rgba(168,85,247,0.40);box-shadow:0 10px 36px rgba(168,85,247,0.20); }

        .sc-bar { position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#7c3aed,#a855f7);transform:scaleX(0);transform-origin:left;transition:transform .3s ease; }
        .sc-card:hover .sc-bar { transform:scaleX(1); }

        .sc-top { display:flex;align-items:flex-start;gap:13px; }
        .sc-icon {
          width:42px;height:42px;border-radius:12px;flex-shrink:0;
          background:linear-gradient(135deg,rgba(168,85,247,0.14),rgba(124,58,237,0.10));
          border:1px solid rgba(168,85,247,0.22);color:#a855f7;
          display:flex;align-items:center;justify-content:center;transition:transform .25s;
        }
        html.dark .sc-icon { color:#c084fc;border-color:rgba(168,85,247,0.32); }
        .sc-card:hover .sc-icon { transform:scale(1.1) rotate(-5deg);box-shadow:0 4px 16px rgba(168,85,247,0.28); }

        .sc-title { font-size:15px;font-weight:700;color:#111827;letter-spacing:-.01em;margin-bottom:3px; }
        html.dark .sc-title { color:#f1f5f9; }
        .sc-sub { font-size:12px;font-weight:500;color:#9ca3af; }
        html.dark .sc-sub { color:rgba(255,255,255,0.42); }

        .sc-footer { display:flex;align-items:center;justify-content:space-between;padding-top:12px;border-top:1px solid rgba(168,85,247,0.08); }
        html.dark .sc-footer { border-top-color:rgba(255,255,255,0.07); }
        .sc-count { font-size:11.5px;font-weight:600;color:#9ca3af; }
        html.dark .sc-count { color:rgba(255,255,255,0.38); }
        .sc-arrow { width:28px;height:28px;border-radius:8px;background:rgba(168,85,247,0.08);color:#9ca3af;display:flex;align-items:center;justify-content:center;transition:all .2s; }
        .sc-card:hover .sc-arrow { background:rgba(168,85,247,0.20);color:#a855f7;transform:translateX(3px); }
        html.dark .sc-arrow { background:rgba(255,255,255,0.07);color:rgba(255,255,255,0.38); }
        html.dark .sc-card:hover .sc-arrow { background:rgba(168,85,247,0.28);color:#c084fc; }

        .sc-glow { position:absolute;inset:0;border-radius:18px;pointer-events:none;background:radial-gradient(circle at 30% 50%,rgba(168,85,247,0.06),transparent 70%);opacity:0;transition:opacity .3s; }
        .sc-card:hover .sc-glow { opacity:1; }
      `}</style>

      <div onClick={() => navigate(`/subject/${subject.id}`)} className="sc-card">
        <div className="sc-bar" />
        <div className="sc-top">
          <div className="sc-icon"><Layers size={18} /></div>
          <div style={{ flex: 1 }}>
            <h3 className="sc-title">{subject.name}</h3>
            <p className="sc-sub">{t("exam.topics", "Topics")}</p>
          </div>
        </div>
        <div className="sc-footer">
          <span className="sc-count">{subject.topicCount ?? "—"} {t("exam.topics", "topics")}</span>
          <span className="sc-arrow"><ArrowRight size={15} /></span>
        </div>
        <div className="sc-glow" />
      </div>
    </>
  );
};

export default SubjectCard;
