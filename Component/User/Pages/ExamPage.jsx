import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../../Api/axios";
import UserLayout from "../UserLayout";
import { useTranslation } from "react-i18next";

const ExamPage = () => {
  const { t } = useTranslation();
  const { examId } = useParams();
  const navigate = useNavigate();
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    api.get(`/user/subjects?examId=${examId}`).then(res => setSubjects(res.data));
  }, [examId]);

  return (
    <UserLayout>
      <>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');

          .ep-title {
            font-family:'Plus Jakarta Sans',sans-serif;
            font-size:22px; font-weight:800; letter-spacing:-.02em;
            color:#111827; margin-bottom:20px;
            position:relative; display:inline-block;
            animation:epTi .4s ease;
          }
          @keyframes epTi{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}
          .ep-title::after{
            content:''; position:absolute; bottom:-4px; left:0;
            width:36px; height:3px; border-radius:2px;
            background:linear-gradient(90deg,#a855f7,#6366f1);
          }
          html.dark .ep-title { color:#f1f5f9; }

          .ep-empty {
            font-family:'Plus Jakarta Sans',sans-serif;
            font-size:14px; color:#9ca3af; padding:40px; text-align:center;
            background:rgba(168,85,247,0.04);
            border:1.5px dashed rgba(168,85,247,0.20); border-radius:16px;
          }
          html.dark .ep-empty {
            background:rgba(255,255,255,0.02); border-color:rgba(255,255,255,0.10);
            color:rgba(255,255,255,0.35);
          }

          .ep-grid { display:grid;grid-template-columns:repeat(1,1fr);gap:12px; }
          @media(min-width:640px){ .ep-grid{ grid-template-columns:repeat(2,1fr); } }

          .ep-card {
            font-family:'Plus Jakarta Sans',sans-serif;
            position:relative;overflow:hidden;background:#fff;
            border:1.5px solid rgba(168,85,247,0.11);border-radius:16px;padding:16px 18px;
            cursor:pointer;display:flex;align-items:center;gap:12px;
            transition:all .22s cubic-bezier(.4,0,.2,1);
            box-shadow:0 2px 10px rgba(168,85,247,0.06);
            animation:epCard .4s ease both;
          }
          @keyframes epCard{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
          .ep-card:hover{ transform:translateY(-3px) translateX(3px);border-color:rgba(168,85,247,0.38);box-shadow:0 8px 28px rgba(168,85,247,0.16); }
          html.dark .ep-card { background:rgba(255,255,255,0.04);border-color:rgba(255,255,255,0.08); }
          html.dark .ep-card:hover { background:rgba(255,255,255,0.07);border-color:rgba(168,85,247,0.38); }

          .ep-accent{position:absolute;left:0;top:20%;bottom:20%;width:3px;border-radius:0 4px 4px 0;background:linear-gradient(135deg,#7c3aed,#a855f7);transform:scaleY(0);transform-origin:center;transition:transform .25s;}
          .ep-card:hover .ep-accent{ transform:scaleY(1); }
          .ep-icon{font-size:20px;width:40px;height:40px;flex-shrink:0;border-radius:10px;background:rgba(168,85,247,0.10);border:1px solid rgba(168,85,247,0.18);display:flex;align-items:center;justify-content:center;transition:transform .2s;}
          .ep-card:hover .ep-icon{ transform:scale(1.1) rotate(-5deg); }
          .ep-name{ flex:1;font-size:14.5px;font-weight:700;color:#111827; }
          html.dark .ep-name { color:#f1f5f9; }
          .ep-arr{font-size:20px;font-weight:300;color:#9ca3af;transition:transform .2s,color .2s;}
          .ep-card:hover .ep-arr{ transform:translateX(4px);color:#a855f7; }
          html.dark .ep-arr { color:rgba(255,255,255,0.38); }
          html.dark .ep-card:hover .ep-arr { color:#c084fc; }
        `}</style>

        <h2 className="ep-title">{t("exam.subjects", "Subjects")}</h2>

        {subjects.length === 0 && (
          <p className="ep-empty">{t("exam.noSubjects", "No subjects found")}</p>
        )}

        <div className="ep-grid">
          {subjects.map((s, i) => (
            <div key={s.id} onClick={() => navigate(`/subject/${s.id}`)}
              className="ep-card" style={{ animationDelay: `${i * .07}s` }}>
              <div className="ep-accent" />
              <div className="ep-icon">📚</div>
              <span className="ep-name">{s.name}</span>
              <span className="ep-arr">›</span>
            </div>
          ))}
        </div>
      </>
    </UserLayout>
  );
};

export default ExamPage;
