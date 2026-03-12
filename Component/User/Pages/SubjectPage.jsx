import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../../Api/axios";
import UserLayout from "../UserLayout";
import SubjectCard from "../Component/SubjectCard";
import { useTranslation } from "react-i18next";

const SubjectPage = () => {
  const { t } = useTranslation();
  const { examId } = useParams();
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    if (!examId) return;
    api.get(`/user/subjects?examId=${examId}`).then(res => setSubjects(res.data));
  }, [examId]);

  return (
    <UserLayout>
      <>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');
          .sp-title{font-family:'Plus Jakarta Sans',sans-serif;font-size:22px;font-weight:800;letter-spacing:-.02em;color:#111827;margin-bottom:20px;position:relative;display:inline-block;animation:spTi .4s ease;}
          @keyframes spTi{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}
          .sp-title::after{content:'';position:absolute;bottom:-4px;left:0;width:36px;height:3px;border-radius:2px;background:linear-gradient(90deg,#7c3aed,#a855f7);}
          html.dark .sp-title{color:#f1f5f9;}
          .sp-empty{font-family:'Plus Jakarta Sans',sans-serif;font-size:14px;color:#9ca3af;padding:40px;text-align:center;background:rgba(168,85,247,0.04);border:1.5px dashed rgba(168,85,247,0.20);border-radius:16px;}
          html.dark .sp-empty{background:rgba(255,255,255,0.02);border-color:rgba(255,255,255,0.10);color:rgba(255,255,255,0.35);}
          .sp-grid{display:grid;grid-template-columns:repeat(1,1fr);gap:14px;}
          @media(min-width:640px){.sp-grid{grid-template-columns:repeat(2,1fr);}}
          .sp-item{animation:spCard .4s ease both;}
          @keyframes spCard{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
        `}</style>

        <h2 className="sp-title">{t("exam.subjects", "Subjects")}</h2>

        {subjects.length === 0 && <p className="sp-empty">{t("exam.noSubjects", "No subjects found")}</p>}

        <div className="sp-grid">
          {subjects.map((s, i) => (
            <div key={s.id} className="sp-item" style={{ animationDelay: `${i * .07}s` }}>
              <SubjectCard subject={s} />
            </div>
          ))}
        </div>
      </>
    </UserLayout>
  );
};

export default SubjectPage;
