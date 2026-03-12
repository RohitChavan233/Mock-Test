import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../../Api/axios";
import UserLayout from "../UserLayout";

const TestPage = () => {
  const { topicId } = useParams();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    api.get(`/user/questions?topicId=${topicId}`).then(res => setQuestions(res.data));
  }, [topicId]);

  const answer = (i) => {
    if (selected !== null) return;
    setSelected(i);
    const correct = questions[index].correct;
    const newScore = i === correct ? score + 1 : score;
    setTimeout(() => {
      setSelected(null);
      if (index + 1 < questions.length) {
        setIndex(index + 1);
        setScore(newScore);
      } else {
        navigate("/result", { state: { score: newScore, total: questions.length } });
      }
    }, 900);
  };

  if (!questions.length) return null;

  const progress = ((index + 1) / questions.length) * 100;
  const LETTERS = ["A","B","C","D","E"];

  return (
    <UserLayout>
      <>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');
          @keyframes tpIn{from{opacity:0;transform:scale(.97) translateY(8px)}to{opacity:1;transform:scale(1) translateY(0)}}

          .tst-hdr{display:flex;align-items:center;gap:14px;margin-bottom:22px;}
          .tst-qnum{font-family:'Plus Jakarta Sans',sans-serif;font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#9ca3af;white-space:nowrap;}
          html.dark .tst-qnum{color:rgba(255,255,255,0.40);}
          .tst-track{flex:1;height:6px;border-radius:6px;background:rgba(99,102,241,0.10);overflow:hidden;}
          html.dark .tst-track{background:rgba(255,255,255,0.09);}
          .tst-fill{height:100%;border-radius:6px;background:linear-gradient(90deg,#6366f1,#34d399);transition:width .45s cubic-bezier(.4,0,.2,1);}
          .tst-pct{font-family:'Plus Jakarta Sans',sans-serif;font-size:12px;font-weight:800;color:#6366f1;white-space:nowrap;}
          html.dark .tst-pct{color:#a5b4fc;}

          .tst-card{
            font-family:'Plus Jakarta Sans',sans-serif;
            background:#fff;border:1.5px solid rgba(99,102,241,0.11);
            border-radius:20px;padding:28px;
            display:flex;flex-direction:column;gap:20px;
            box-shadow:0 4px 24px rgba(99,102,241,0.08);
            animation:tpIn .35s cubic-bezier(.34,1.56,.64,1);
          }
          html.dark .tst-card{background:rgba(255,255,255,0.04);border-color:rgba(255,255,255,0.08);box-shadow:0 4px 24px rgba(0,0,0,0.3);}

          .tst-qlbl{font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#6366f1;display:flex;align-items:center;gap:8px;}
          html.dark .tst-qlbl{color:#818cf8;}
          .tst-qlbl-dot{width:7px;height:7px;border-radius:50%;background:linear-gradient(135deg,#6366f1,#34d399);}

          .tst-question{font-size:17px;font-weight:600;line-height:1.65;color:#111827;}
          html.dark .tst-question{color:#f1f5f9;}

          .tst-opts{display:flex;flex-direction:column;gap:10px;}

          .tst-opt{
            font-family:'Plus Jakarta Sans',sans-serif;
            display:flex;align-items:center;gap:13px;width:100%;
            padding:13px 16px;border:1.5px solid rgba(99,102,241,0.11);border-radius:13px;
            background:#f9fafb;cursor:pointer;text-align:left;
            font-size:14px;font-weight:500;color:#374151;
            box-shadow:0 1px 6px rgba(99,102,241,0.04);transition:all .2s;
          }
          .tst-opt:hover:not(:disabled){background:rgba(99,102,241,0.07);border-color:rgba(99,102,241,0.38);transform:translateX(5px);box-shadow:0 4px 18px rgba(99,102,241,0.13);color:#111827;}
          html.dark .tst-opt{background:rgba(255,255,255,0.05);border-color:rgba(255,255,255,0.08);color:#e2e8f0;}
          html.dark .tst-opt:hover:not(:disabled){background:rgba(99,102,241,0.14);border-color:rgba(99,102,241,0.40);color:#f1f5f9;}

          /* Feedback states */
          .tst-opt-correct{background:rgba(16,185,129,0.10)!important;border-color:rgba(16,185,129,0.38)!important;color:#059669!important;transform:translateX(5px);}
          html.dark .tst-opt-correct{background:rgba(16,185,129,0.18)!important;border-color:rgba(16,185,129,0.40)!important;color:#34d399!important;}
          .tst-opt-wrong{background:rgba(239,68,68,0.09)!important;border-color:rgba(239,68,68,0.35)!important;color:#dc2626!important;}
          html.dark .tst-opt-wrong{background:rgba(239,68,68,0.16)!important;border-color:rgba(239,68,68,0.38)!important;color:#fca5a5!important;}

          .tst-letter{width:30px;height:30px;border-radius:9px;flex-shrink:0;background:rgba(99,102,241,0.10);color:#6366f1;font-size:12px;font-weight:900;display:flex;align-items:center;justify-content:center;transition:all .2s;}
          html.dark .tst-letter{background:rgba(99,102,241,0.20);color:#a5b4fc;}
          .tst-opt:hover:not(:disabled) .tst-letter{background:rgba(99,102,241,0.22);transform:scale(1.1);}
        `}</style>

        {/* Progress header */}
        <div className="tst-hdr">
          <span className="tst-qnum">Q {index + 1} / {questions.length}</span>
          <div className="tst-track"><div className="tst-fill" style={{ width: `${progress}%` }} /></div>
          <span className="tst-pct">{Math.round(progress)}%</span>
        </div>

        <div className="tst-card" key={index}>
          <div className="tst-qlbl">
            <span className="tst-qlbl-dot" />
            Question {index + 1}
          </div>

          <p className="tst-question">{questions[index].question}</p>

          <div className="tst-opts">
            {questions[index].options.map((opt, i) => {
              let extra = "";
              if (selected !== null) {
                if (i === questions[index].correct) extra = " tst-opt-correct";
                else if (i === selected) extra = " tst-opt-wrong";
              }
              return (
                <button key={i} onClick={() => answer(i)}
                  className={`tst-opt${extra}`}
                  disabled={selected !== null}>
                  <span className="tst-letter">{LETTERS[i]}</span>
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      </>
    </UserLayout>
  );
};

export default TestPage;
