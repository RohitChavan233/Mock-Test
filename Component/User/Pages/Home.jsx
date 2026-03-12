import { useEffect, useState } from "react";
import api from "../../Api/axios";
import UserLayout from "../UserLayout";
import ExamCard from "../Component/ExamCard";
import AiChatIcon from "../../Aichatboat/Chatboticon";
import AiChatSlider from "../../Aichatboat/AiChatSlider";

const Home = () => {
  const [exams, setExams] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    api.get("/user/exams").then(res => setExams(res.data));
  }, []);

  return (
    <UserLayout>
      <>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');

          .hm-title {
            font-family: 'Plus Jakarta Sans', sans-serif;
            font-size: 22px; font-weight: 800; letter-spacing: -.02em;
            color: #111827; margin-bottom: 22px;
            position: relative; display: inline-block;
            animation: hmTi .4s ease;
          }
          @keyframes hmTi { from{opacity:0;transform:translateY(-8px)} to{opacity:1;transform:translateY(0)} }
          .hm-title::after {
            content: ''; position: absolute; bottom: -5px; left: 0;
            width: 36px; height: 3px; border-radius: 2px;
            background: linear-gradient(90deg, #6366f1, #34d399);
          }
          html.dark .hm-title { color: #f1f5f9; }

          .hm-grid {
            display: grid; grid-template-columns: 1fr; gap: 16px;
          }
          @media(min-width: 640px) { .hm-grid { grid-template-columns: repeat(2,1fr); } }
          @media(min-width: 1100px){ .hm-grid { grid-template-columns: repeat(3,1fr); } }

          .hm-item { animation: hmCard .45s ease both; }
          @keyframes hmCard { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
        `}</style>

        <h2 className="hm-title">Choose an Exam</h2>

        <div className="hm-grid">
          {exams.map((exam, i) => (
            <div key={exam.id} className="hm-item" style={{ animationDelay: `${i * .07}s` }}>
              <ExamCard exam={exam} />
            </div>
          ))}
        </div>

        <AiChatIcon onClick={() => setOpen(true)} />
        <AiChatSlider open={open} onClose={() => setOpen(false)} />
      </>
    </UserLayout>
  );
};

export default Home;
