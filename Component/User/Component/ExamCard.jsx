import { ArrowRight, BookOpen } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

const ExamCard = ({ exam, isRealExam = false }) => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleClick = () => {
    navigate(isRealExam ? `/real-exam/${exam.id}` : `/exam/${exam.id}`);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');

        .ec-card {
          font-family: 'Plus Jakarta Sans', sans-serif;
          position: relative; overflow: hidden;
          background: #fff;
          border: 1.5px solid rgba(99,102,241,0.10);
          border-radius: 18px; padding: 20px; cursor: pointer;
          display: flex; flex-direction: column; gap: 16px;
          transition: all .25s cubic-bezier(.4,0,.2,1);
          box-shadow: 0 2px 12px rgba(99,102,241,0.06);
          animation: ecIn .4s ease both;
        }
        @keyframes ecIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
        .ec-card:hover {
          transform: translateY(-5px);
          border-color: rgba(99,102,241,0.35);
          box-shadow: 0 10px 36px rgba(99,102,241,0.16);
        }
        html.dark .ec-card {
          background: rgba(255,255,255,0.04);
          border-color: rgba(255,255,255,0.08);
          box-shadow: 0 2px 16px rgba(0,0,0,0.3);
        }
        html.dark .ec-card:hover {
          background: rgba(255,255,255,0.07);
          border-color: rgba(99,102,241,0.40);
          box-shadow: 0 10px 36px rgba(99,102,241,0.22);
        }

        .ec-bar {
          position: absolute; top: 0; left: 0; right: 0; height: 3px;
          background: linear-gradient(90deg, #6366f1, #34d399);
          transform: scaleX(0); transform-origin: left; transition: transform .3s ease;
        }
        .ec-card:hover .ec-bar { transform: scaleX(1); }

        .ec-top { display: flex; align-items: flex-start; gap: 13px; }

        .ec-icon {
          width: 42px; height: 42px; border-radius: 12px; flex-shrink: 0;
          background: linear-gradient(135deg, rgba(99,102,241,0.14), rgba(52,211,153,0.10));
          border: 1px solid rgba(99,102,241,0.20); color: #6366f1;
          display: flex; align-items: center; justify-content: center;
          transition: transform .25s;
        }
        html.dark .ec-icon { color: #818cf8; border-color: rgba(99,102,241,0.30); }
        .ec-card:hover .ec-icon { transform: scale(1.1) rotate(-5deg); box-shadow: 0 4px 16px rgba(99,102,241,0.25); }

        .ec-title {
          font-size: 15px; font-weight: 700; color: #111827;
          letter-spacing: -.01em; margin-bottom: 3px;
        }
        html.dark .ec-title { color: #f1f5f9; }

        .ec-sub { font-size: 12px; font-weight: 500; color: #9ca3af; }
        html.dark .ec-sub { color: rgba(255,255,255,0.42); }

        .ec-footer {
          display: flex; align-items: center; justify-content: space-between;
          padding-top: 12px; border-top: 1px solid rgba(99,102,241,0.08);
        }
        html.dark .ec-footer { border-top-color: rgba(255,255,255,0.07); }

        .ec-count { font-size: 11.5px; font-weight: 600; color: #9ca3af; }
        html.dark .ec-count { color: rgba(255,255,255,0.38); }

        .ec-arrow {
          width: 28px; height: 28px; border-radius: 8px;
          background: rgba(99,102,241,0.08); color: #9ca3af;
          display: flex; align-items: center; justify-content: center; transition: all .2s;
        }
        .ec-card:hover .ec-arrow { background: rgba(99,102,241,0.18); color: #6366f1; transform: translateX(3px); }
        html.dark .ec-arrow { background: rgba(255,255,255,0.07); color: rgba(255,255,255,0.38); }
        html.dark .ec-card:hover .ec-arrow { background: rgba(99,102,241,0.28); color: #818cf8; }

        .ec-glow {
          position: absolute; inset: 0; border-radius: 18px; pointer-events: none;
          background: radial-gradient(circle at 30% 50%, rgba(99,102,241,0.06), transparent 70%);
          opacity: 0; transition: opacity .3s;
        }
        .ec-card:hover .ec-glow { opacity: 1; }
      `}</style>

      <div onClick={handleClick} className="ec-card">
        <div className="ec-bar" />

        <div className="ec-top">
          <div className="ec-icon"><BookOpen size={18} /></div>
          <div style={{ flex: 1 }}>
            <h3 className="ec-title">{exam.name}</h3>
            <p className="ec-sub">
              {isRealExam ? t("exam.realExam", "Real Exam") : t("exam.startTest", "Start Test")}
            </p>
          </div>
        </div>

        <div className="ec-footer">
          <span className="ec-count">{exam.subjectCount || 0} {t("exam.subjects", "subjects")}</span>
          <span className="ec-arrow"><ArrowRight size={15} /></span>
        </div>

        <div className="ec-glow" />
      </div>
    </>
  );
};

export default ExamCard;
