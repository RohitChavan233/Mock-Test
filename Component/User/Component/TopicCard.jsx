import { useNavigate } from "react-router-dom";
import { Play } from "lucide-react";
import { useTranslation } from "react-i18next";

const TopicCTA = ({ topic }) => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');

        .tc-wrap {
          font-family: 'Plus Jakarta Sans', sans-serif;
          background: #fff;
          border: 1.5px solid rgba(16,185,129,0.11);
          border-radius: 14px; padding: 14px 16px;
          display: flex; align-items: center; justify-content: space-between;
          transition: all .22s; box-shadow: 0 2px 10px rgba(16,185,129,0.05);
          animation: tcIn .35s ease both;
        }
        @keyframes tcIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
        .tc-wrap:hover {
          border-color: rgba(16,185,129,0.35);
          box-shadow: 0 6px 24px rgba(16,185,129,0.14);
          transform: translateY(-2px);
        }
        html.dark .tc-wrap {
          background: rgba(255,255,255,0.04);
          border-color: rgba(255,255,255,0.08);
        }
        html.dark .tc-wrap:hover {
          background: rgba(255,255,255,0.07);
          border-color: rgba(16,185,129,0.35);
          box-shadow: 0 6px 24px rgba(16,185,129,0.14);
        }

        .tc-title { font-size: 14px; font-weight: 700; color: #111827; margin-bottom: 3px; }
        html.dark .tc-title { color: #f1f5f9; }
        .tc-sub { font-size: 11.5px; font-weight: 500; color: #9ca3af; }
        html.dark .tc-sub { color: rgba(255,255,255,0.40); }

        .tc-btn {
          display: flex; align-items: center; gap: 7px;
          padding: 9px 16px; border-radius: 10px;
          font-size: 12.5px; font-weight: 700;
          font-family: 'Plus Jakarta Sans', sans-serif;
          color: #fff; background: linear-gradient(135deg, #059669, #10b981);
          border: none; cursor: pointer;
          box-shadow: 0 3px 12px rgba(16,185,129,0.3);
          transition: all .22s; white-space: nowrap; flex-shrink: 0;
        }
        .tc-btn:hover { transform: translateY(-2px) scale(1.04); box-shadow: 0 6px 20px rgba(16,185,129,0.45); }
        .tc-btn:active { transform: translateY(0); }
      `}</style>

      <div className="tc-wrap">
        <div>
          <h3 className="tc-title">{topic.name}</h3>
          <p className="tc-sub">{topic.questionCount ?? "—"} {t("exam.questions", "questions")}</p>
        </div>
        <button onClick={() => navigate(`/test/${topic.id}`)} className="tc-btn">
          <Play size={14} />
          {t("common.start", "Start")}
        </button>
      </div>
    </>
  );
};

export default TopicCTA;
