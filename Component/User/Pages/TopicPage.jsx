import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../../Api/axios";
import UserLayout from "../UserLayout";
import TopicCard from "../Component/TopicCard";
import { useTranslation } from "react-i18next";

const TopicPage = () => {
  const { t } = useTranslation();
  const { subjectId } = useParams();
  const [topics, setTopics] = useState([]);

  useEffect(() => {
    api.get(`/user/topics?subjectId=${subjectId}`).then(res => setTopics(res.data));
  }, [subjectId]);

  return (
    <UserLayout>
      <>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');
          .tp-title{font-family:'Plus Jakarta Sans',sans-serif;font-size:22px;font-weight:800;letter-spacing:-.02em;color:#111827;margin-bottom:20px;position:relative;display:inline-block;animation:tpTi .4s ease;}
          @keyframes tpTi{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}
          .tp-title::after{content:'';position:absolute;bottom:-4px;left:0;width:36px;height:3px;border-radius:2px;background:linear-gradient(90deg,#059669,#10b981);}
          html.dark .tp-title{color:#f1f5f9;}
          .tp-empty{font-family:'Plus Jakarta Sans',sans-serif;font-size:14px;color:#9ca3af;padding:40px;text-align:center;background:rgba(16,185,129,0.04);border:1.5px dashed rgba(16,185,129,0.20);border-radius:16px;}
          html.dark .tp-empty{background:rgba(255,255,255,0.02);border-color:rgba(255,255,255,0.10);color:rgba(255,255,255,0.35);}
          .tp-grid{display:grid;grid-template-columns:repeat(1,1fr);gap:10px;}
          @media(min-width:640px){.tp-grid{grid-template-columns:repeat(2,1fr);}}
          .tp-item{animation:tpCard .38s ease both;}
          @keyframes tpCard{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
        `}</style>

        <h2 className="tp-title">{t("exam.topics", "Topics")}</h2>

        {topics.length === 0 && <p className="tp-empty">{t("exam.noTopics", "No topics found")}</p>}

        <div className="tp-grid">
          {topics.map((topic, i) => (
            <div key={topic.id} className="tp-item" style={{ animationDelay: `${i * .06}s` }}>
              <TopicCard topic={topic} />
            </div>
          ))}
        </div>
      </>
    </UserLayout>
  );
};

export default TopicPage;
