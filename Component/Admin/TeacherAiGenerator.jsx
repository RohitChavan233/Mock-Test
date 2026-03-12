import React, { useEffect, useState } from "react";
import api from "../Api/axios";

const TeacherAiGenerator = ({ isDark }) => {
  const [file, setFile] = useState(null);
  const [exams, setExams] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [topics, setTopics] = useState([]);
  const [examId, setExamId] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [topicId, setTopicId] = useState("");
  const [prompt, setPrompt] = useState("");
  const [count, setCount] = useState(5);
  const [type, setType] = useState("MCQ");
  const [difficulty, setDifficulty] = useState("EASY");
  const [drafts, setDrafts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editQuestion, setEditQuestion] = useState("");
  const [editOptions, setEditOptions] = useState([]);
  const d = isDark;

  useEffect(() => {
    api.get("/admin/exams").then(r => setExams(r.data)).catch(console.log);
  }, []);

  const loadSubjects = async (eid) => {
    const res = await api.get(`/admin/subjects?examId=${eid}`);
    setSubjects(res.data); setSubjectId(""); setTopics([]); setTopicId("");
  };

  const loadTopics = async (sid) => {
    const res = await api.get(`/admin/topics?subjectId=${sid}`);
    setTopics(res.data); setTopicId("");
  };

  const generate = async () => {
    if (!file) return alert("Upload file first");
    if (!topicId) return alert("Select topic first");
    const fd = new FormData();
    fd.append("file", file);
    fd.append("topicId", Number(topicId));
    fd.append("prompt", prompt);
    fd.append("questionCount", count);
    fd.append("type", type);
    fd.append("difficulty", difficulty);
    try {
      setLoading(true);
      await api.post("/assign/generate", fd, { headers: { "Content-Type": "multipart/form-data" } });
      loadDrafts();
    } catch (err) {
      console.log(err); alert("AI generation failed");
    } finally {
      setLoading(false);
    }
  };

  const loadDrafts = async () => {
    const res = await api.get(`/review/drafts/topic/${topicId}`);
    setDrafts(res.data);
  };

  const remove = async (id) => {
    if (!window.confirm("Delete question?")) return;
    await api.delete(`/admin/questions/${id}`);
    loadDrafts();
  };

  const saveEdit = async (q) => {
    await api.put(`/review/drafts/${q.id}`, { ...q, question: editQuestion, options: editOptions });
    setEditId(null); loadDrafts();
  };

  const approve = async () => {
    await api.post(`/approve?topicId=${topicId}`);
    alert("Questions approved!"); setDrafts([]);
  };

  const card = `ai-card ${d ? "ai-card-dark" : "ai-card-light"}`;
  const sel  = `ai-select ${d ? "ai-sel-dark" : "ai-sel-light"}`;
  const inp  = `ai-input ${d ? "ai-inp-dark" : "ai-inp-light"}`;

  return (
    <div className="ai-wrap">

      {/* Hero */}
      <div className={`ai-hero ${d ? "ai-hero-dark" : "ai-hero-light"}`}>
        <div>
          <h2 className={`ai-hero-title ${d ? "t-dark" : "t-light"}`}>🤖 AI Question Generator</h2>
          <p className={d ? "t-muted-dark" : "t-muted-light"}>Upload a document and let AI create exam questions for you</p>
        </div>
        <div className="ai-powered">
          ✨ Powered by AI
          <span className="ai-shimmer" />
        </div>
      </div>

      {/* Step 01 */}
      <div className={card}>
        <div className="ai-step-hdr">
          <div className="ai-step-num">01</div>
          <h3 className={`ai-step-title ${d ? "t-dark" : "t-light"}`}>📄 Upload Study Material</h3>
        </div>
        <label className={`ai-drop ${file ? "ai-drop-ready" : ""} ${d ? "ai-drop-dark" : "ai-drop-light"}`}>
          <input type="file" onChange={e => setFile(e.target.files[0])} style={{ display: "none" }} />
          <span className="ai-drop-icon">{file ? "✅" : "📂"}</span>
          <span className={`ai-drop-label ${d ? "t-dark" : "t-light"}`}>{file ? file.name : "Click to upload PDF / DOCX / TXT"}</span>
          <span className={d ? "t-muted-dark" : "t-muted-light"} style={{ fontSize: 11.5 }}>
            {file ? "File ready for processing" : "Supports PDF, DOCX, TXT files"}
          </span>
        </label>
      </div>

      {/* Step 02 */}
      <div className={card}>
        <div className="ai-step-hdr">
          <div className="ai-step-num">02</div>
          <h3 className={`ai-step-title ${d ? "t-dark" : "t-light"}`}>🎯 Select Scope</h3>
        </div>
        <div className="ai-sel-grid">
          {[
            { label:"EXAM",    val:examId,    opts:exams,    placeholder:"— Select Exam —",    onChange: e => { setExamId(e.target.value); loadSubjects(e.target.value); }, disabled:false },
            { label:"SUBJECT", val:subjectId, opts:subjects, placeholder:"— Select Subject —", onChange: e => { setSubjectId(e.target.value); loadTopics(e.target.value); }, disabled:!examId },
            { label:"TOPIC",   val:topicId,   opts:topics,   placeholder:"— Select Topic —",   onChange: e => setTopicId(e.target.value), disabled:!subjectId },
          ].map(({ label, val, opts, placeholder, onChange, disabled }) => (
            <div key={label}>
              <label className={`ai-label ${d ? "t-muted-dark" : "t-muted-light"}`}>{label}</label>
              <select value={val} onChange={onChange} disabled={disabled} className={sel}>
                <option value="">{placeholder}</option>
                {opts.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}
              </select>
            </div>
          ))}
        </div>
      </div>

      {/* Step 03 */}
      <div className={card}>
        <div className="ai-step-hdr">
          <div className="ai-step-num">03</div>
          <h3 className={`ai-step-title ${d ? "t-dark" : "t-light"}`}>⚙️ Configure Generation</h3>
        </div>

        <div className="ai-cfg-grid">
          {/* Count */}
          <div>
            <label className={`ai-label ${d ? "t-muted-dark" : "t-muted-light"}`}>QUESTION COUNT</label>
            <div className={`ai-counter ${d ? "ai-counter-dark" : "ai-counter-light"}`}>
              <button className="ai-cnt-btn" onClick={() => setCount(c => Math.max(1, c - 1))}>−</button>
              <span className={`ai-cnt-val ${d ? "t-dark" : "t-light"}`}>{count}</span>
              <button className="ai-cnt-btn" onClick={() => setCount(c => Math.min(20, c + 1))}>+</button>
            </div>
          </div>

          {/* Type */}
          <div>
            <label className={`ai-label ${d ? "t-muted-dark" : "t-muted-light"}`}>QUESTION TYPE</label>
            <div className="ai-tabs">
              {[["MCQ","🔘"],["MULTI","☑️"],["NAQ","🔢"]].map(([t,ic]) => (
                <button
                  key={t}
                  className={`ai-tab ${type===t?"ai-tab-on":""} ${d?"ai-tab-dark":"ai-tab-light"}`}
                  style={type===t?{background:"rgba(99,102,241,.2)",color:"#818cf8",borderColor:"rgba(99,102,241,.4)"}:{}}
                  onClick={()=>setType(t)}
                >{ic} {t}</button>
              ))}
            </div>
          </div>

          {/* Difficulty */}
          <div>
            <label className={`ai-label ${d ? "t-muted-dark" : "t-muted-light"}`}>DIFFICULTY</label>
            <div className="ai-tabs">
              {[["EASY","🟢","#10b981","rgba(16,185,129,.2)"],["MEDIUM","🟡","#f59e0b","rgba(245,158,11,.2)"],["HARD","🔴","#ef4444","rgba(239,68,68,.2)"]].map(([dv,ic,c,bg]) => (
                <button
                  key={dv}
                  className={`ai-tab ${difficulty===dv?"ai-tab-on":""} ${d?"ai-tab-dark":"ai-tab-light"}`}
                  style={difficulty===dv?{background:bg,color:c,borderColor:`${c}60`}:{}}
                  onClick={()=>setDifficulty(dv)}
                >{ic} {dv}</button>
              ))}
            </div>
          </div>
        </div>

        {/* Prompt */}
        <div style={{ marginTop: 16 }}>
          <label className={`ai-label ${d ? "t-muted-dark" : "t-muted-light"}`}>💬 SPECIAL INSTRUCTIONS (OPTIONAL)</label>
          <textarea
            placeholder="e.g. Focus on formulas, avoid definition questions, use simple language..."
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            rows={3}
            className={`ai-textarea ${d ? "ai-inp-dark" : "ai-inp-light"}`}
          />
        </div>
      </div>

      {/* Generate btn */}
      <button disabled={loading} onClick={generate} className={`ai-gen-btn ${loading?"ai-gen-loading":""}`}>
        {loading
          ? <><span className="ai-spinner" />Generating Questions...</>
          : <>✨ Generate Questions with AI</>
        }
      </button>

      {/* Drafts */}
      {drafts.length > 0 && (
        <div className="ai-drafts">
          <div className="ai-drafts-hdr">
            <h3 className={`ai-drafts-title ${d ? "t-dark" : "t-light"}`}>📋 Generated Questions</h3>
            <span className="ai-drafts-count">{drafts.length} ready</span>
          </div>

          {drafts.map((q, i) => (
            <div key={q.id} className={`ai-draft ${d ? "ai-draft-dark" : "ai-draft-light"}`} style={{ "--delay": `${i * .06}s` }}>
              {editId === q.id ? (
                <div className="ai-edit-fields">
                  <input value={editQuestion} onChange={e => setEditQuestion(e.target.value)} className={inp} placeholder="Question..." />
                  {editOptions.map((opt, oi) => (
                    <input key={oi} value={opt}
                      onChange={e => { const u = [...editOptions]; u[oi] = e.target.value; setEditOptions(u); }}
                      className={inp} placeholder={`Option ${String.fromCharCode(65 + oi)}`}
                    />
                  ))}
                </div>
              ) : (
                <div>
                  <div className="ai-draft-badges">
                    <span className="ai-badge-sm" style={{ background:"rgba(99,102,241,.15)",color:"#818cf8" }}>{q.type}</span>
                    <span className="ai-badge-sm" style={{ background:"rgba(245,158,11,.15)",color:"#fbbf24" }}>{q.difficulty}</span>
                    <span className={`ai-draft-num ${d?"t-muted-dark":"t-muted-light"}`}>#{i+1}</span>
                  </div>
                  <p className={`ai-draft-q ${d?"t-dark":"t-light"}`}>{q.question}</p>
                  {q.options && (
                    <div className="ai-draft-opts">
                      {q.options.map((opt, oi) => (
                        <div key={oi} className={`ai-draft-opt ${q.correct===oi?"ai-draft-opt-correct":d?"ai-draft-opt-dark":"ai-draft-opt-light"}`}>
                          <span className="ai-opt-l">{String.fromCharCode(65+oi)}</span>
                          <span>{opt}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div className="ai-draft-actions">
                {editId === q.id ? (
                  <>
                    <button className="ai-act ai-act-save" onClick={()=>saveEdit(q)}>💾 Save</button>
                    <button className="ai-act ai-act-ghost" onClick={()=>setEditId(null)}>Cancel</button>
                  </>
                ) : (
                  <>
                    <button className="ai-act ai-act-edit" onClick={()=>{setEditId(q.id);setEditQuestion(q.question);setEditOptions(q.options||[]);}}>✏️ Edit</button>
                    <button className="ai-act ai-act-del" onClick={()=>remove(q.id)}>🗑️ Delete</button>
                  </>
                )}
              </div>
            </div>
          ))}

          <button onClick={approve} className="ai-approve-btn">
            ✅ Approve All & Save to Question Bank
          </button>
        </div>
      )}

      <style>{`
        .ai-wrap { display:flex;flex-direction:column;gap:18px;max-width:840px;margin:0 auto; }

        /* Hero */
        .ai-hero {
          display:flex;align-items:center;justify-content:space-between;
          padding:18px 22px;border-radius:16px;flex-wrap:wrap;gap:12px;
        }
        .ai-hero-dark  { background:rgba(124,58,237,.12);border:1.5px solid rgba(124,58,237,.22); }
        .ai-hero-light { background:linear-gradient(135deg,rgba(99,102,241,.07),rgba(236,72,153,.05));border:1.5px solid rgba(99,102,241,.15); }
        .ai-hero-title { font-size:19px;font-weight:800;margin-bottom:4px; }

        .ai-powered {
          position:relative;overflow:hidden;
          padding:7px 16px;border-radius:20px;
          font-size:12px;font-weight:800;letter-spacing:.04em;color:#fff;
          background:linear-gradient(135deg,#7c3aed,#ec4899,#6366f1);
          box-shadow:0 4px 18px rgba(124,58,237,.4);
          animation:aiHeroPulse 2.5s ease-in-out infinite;
        }
        @keyframes aiHeroPulse { 0%,100%{box-shadow:0 4px 18px rgba(124,58,237,.4)} 50%{box-shadow:0 4px 28px rgba(236,72,153,.6)} }
        .ai-shimmer {
          position:absolute;inset:0;
          background:linear-gradient(120deg,transparent,rgba(255,255,255,.35),transparent);
          animation:shimmer 2.5s linear infinite;
        }
        @keyframes shimmer { from{transform:translateX(-100%)} to{transform:translateX(200%)} }

        /* Cards */
        .ai-card {
          border-radius:16px;padding:20px;
          display:flex;flex-direction:column;gap:16px;
          transition:box-shadow .3s;
        }
        .ai-card-dark  { background:rgba(255,255,255,.04);border:1.5px solid rgba(255,255,255,.08); }
        .ai-card-light { background:#fff;border:1.5px solid rgba(99,102,241,.1);box-shadow:0 2px 16px rgba(99,102,241,.06); }
        .ai-card:hover { box-shadow:0 6px 28px rgba(124,58,237,.12); }

        .ai-step-hdr { display:flex;align-items:center;gap:12px; }
        .ai-step-num {
          width:28px;height:28px;border-radius:9px;flex-shrink:0;
          background:rgba(124,58,237,.18);color:#c084fc;
          font-size:11px;font-weight:900;letter-spacing:.04em;
          display:flex;align-items:center;justify-content:center;
        }
        .ai-step-title { font-size:14.5px;font-weight:700; }

        /* File drop */
        .ai-drop {
          display:flex;flex-direction:column;align-items:center;gap:7px;
          padding:28px;border-radius:14px;cursor:pointer;transition:all .25s;
        }
        .ai-drop-dark  { border:2px dashed rgba(124,58,237,.28);background:rgba(124,58,237,.04); }
        .ai-drop-dark:hover  { border-color:rgba(124,58,237,.55);background:rgba(124,58,237,.09); }
        .ai-drop-light { border:2px dashed rgba(99,102,241,.22);background:rgba(99,102,241,.03); }
        .ai-drop-light:hover { border-color:rgba(99,102,241,.45);background:rgba(99,102,241,.07); }
        .ai-drop-ready { border-style:solid !important; }
        .ai-drop-icon  { font-size:32px; }
        .ai-drop-label { font-size:13.5px;font-weight:600; }

        /* Selects */
        .ai-sel-grid { display:grid;grid-template-columns:repeat(3,1fr);gap:12px; }
        @media(max-width:600px){ .ai-sel-grid{ grid-template-columns:1fr; } }
        .ai-label { display:block;font-size:10.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;margin-bottom:7px; }

        .ai-select {
          width:100%;padding:9px 13px;border-radius:10px;font-size:13.5px;
          outline:none;cursor:pointer;transition:border .2s;font-family:inherit;
        }
        .ai-sel-dark  { background:rgba(255,255,255,.06);border:1.5px solid rgba(255,255,255,.1);color:#f1f5f9; }
        .ai-sel-dark:focus  { border-color:#a855f7;box-shadow:0 0 0 3px rgba(168,85,247,.18); }
        .ai-sel-light { background:#fff;border:1.5px solid rgba(99,102,241,.2);color:#1f2937; }
        .ai-sel-light:focus { border-color:#6366f1;box-shadow:0 0 0 3px rgba(99,102,241,.12); }
        .ai-select:disabled { opacity:.45;cursor:not-allowed; }

        /* Config grid */
        .ai-cfg-grid { display:grid;grid-template-columns:auto 1fr 1fr;gap:16px;align-items:start; }
        @media(max-width:580px){ .ai-cfg-grid{ grid-template-columns:1fr; } }

        .ai-counter { display:flex;align-items:center;border-radius:10px;overflow:hidden;width:fit-content;border:1.5px solid; }
        .ai-counter-dark  { border-color:rgba(255,255,255,.1); }
        .ai-counter-light { border-color:rgba(99,102,241,.2); }
        .ai-cnt-btn {
          width:34px;height:38px;border:none;cursor:pointer;
          font-size:18px;font-weight:800;transition:background .2s;display:flex;align-items:center;justify-content:center;
        }
        .ai-counter-dark .ai-cnt-btn  { background:rgba(124,58,237,.15);color:#c084fc; }
        .ai-counter-dark .ai-cnt-btn:hover  { background:rgba(124,58,237,.28); }
        .ai-counter-light .ai-cnt-btn { background:rgba(99,102,241,.08);color:#6366f1; }
        .ai-counter-light .ai-cnt-btn:hover { background:rgba(99,102,241,.18); }
        .ai-cnt-val { width:38px;text-align:center;font-size:15px;font-weight:800; }

        .ai-tabs { display:flex;gap:5px;flex-wrap:wrap; }
        .ai-tab {
          padding:7px 11px;border-radius:8px;font-size:11.5px;font-weight:600;
          cursor:pointer;border:1.5px solid;transition:all .2s;
        }
        .ai-tab-dark  { background:transparent;color:rgba(255,255,255,.4);border-color:rgba(255,255,255,.1); }
        .ai-tab-dark:hover  { border-color:rgba(255,255,255,.25);color:rgba(255,255,255,.8); }
        .ai-tab-light { background:#fff;color:#6b7280;border-color:#e5e7eb; }
        .ai-tab-light:hover { border-color:#6366f1;color:#4f46e5; }
        .ai-tab-on { transform:scale(1.04);box-shadow:0 2px 10px rgba(99,102,241,.2); }

        .ai-textarea, .ai-input {
          width:100%;padding:10px 14px;border-radius:11px;font-size:13.5px;
          outline:none;font-family:inherit;transition:border .2s,box-shadow .2s;
        }
        .ai-textarea { resize:vertical;line-height:1.55; }
        .ai-inp-dark  { background:rgba(255,255,255,.06);border:1.5px solid rgba(255,255,255,.1);color:#f1f5f9; }
        .ai-inp-dark::placeholder { color:rgba(255,255,255,.28); }
        .ai-inp-dark:focus  { border-color:#a855f7;box-shadow:0 0 0 3px rgba(168,85,247,.18); }
        .ai-inp-light { background:#fff;border:1.5px solid rgba(99,102,241,.2);color:#1f2937; }
        .ai-inp-light::placeholder { color:#9ca3af; }
        .ai-inp-light:focus { border-color:#6366f1;box-shadow:0 0 0 3px rgba(99,102,241,.12); }

        /* Generate button */
        .ai-gen-btn {
          padding:14px 32px;border-radius:14px;font-size:16px;font-weight:800;
          color:#fff;border:none;cursor:pointer;
          background:linear-gradient(135deg,#7c3aed,#ec4899,#6366f1);
          box-shadow:0 6px 26px rgba(124,58,237,.45);
          display:flex;align-items:center;justify-content:center;gap:10px;
          transition:all .25s;
          animation:genGlow 2.5s ease-in-out infinite;
        }
        @keyframes genGlow {
          0%,100%{box-shadow:0 6px 26px rgba(124,58,237,.45)}
          50%{box-shadow:0 8px 36px rgba(236,72,153,.65)}
        }
        .ai-gen-btn:hover { transform:translateY(-3px);filter:brightness(1.1); }
        .ai-gen-btn:disabled { opacity:.7;cursor:not-allowed;transform:none;animation:none; }
        .ai-gen-loading { animation:none; }

        .ai-spinner {
          width:18px;height:18px;border-radius:50%;flex-shrink:0;
          border:3px solid rgba(255,255,255,.25);border-top-color:#fff;
          animation:spin .7s linear infinite;
        }
        @keyframes spin { to{transform:rotate(360deg)} }

        /* Drafts */
        .ai-drafts { display:flex;flex-direction:column;gap:14px; }
        .ai-drafts-hdr { display:flex;align-items:center;justify-content:space-between; }
        .ai-drafts-title { font-size:15px;font-weight:700; }
        .ai-drafts-count { font-size:11px;font-weight:700;padding:3px 10px;border-radius:20px;background:rgba(124,58,237,.15);color:#c084fc; }

        .ai-draft {
          border-radius:14px;padding:16px;
          display:flex;flex-direction:column;gap:12px;
          border:1.5px solid;
          transition:all .22s;
          animation:draftIn .4s ease both;
          animation-delay:var(--delay,0s);
        }
        @keyframes draftIn { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
        .ai-draft-dark  { background:rgba(255,255,255,.04);border-color:rgba(255,255,255,.07); }
        .ai-draft-dark:hover  { background:rgba(255,255,255,.07);border-color:rgba(124,58,237,.3);box-shadow:0 4px 20px rgba(124,58,237,.15); }
        .ai-draft-light { background:#fff;border-color:rgba(99,102,241,.1); }
        .ai-draft-light:hover { border-color:rgba(99,102,241,.28);box-shadow:0 4px 18px rgba(99,102,241,.1); }

        .ai-draft-badges { display:flex;align-items:center;gap:8px;margin-bottom:8px; }
        .ai-badge-sm { font-size:10px;font-weight:700;padding:2px 9px;border-radius:20px; }
        .ai-draft-num { font-size:11px;margin-left:auto; }
        .ai-draft-q { font-size:14px;font-weight:600;line-height:1.5; }

        .ai-draft-opts { display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px; }
        @media(max-width:480px){ .ai-draft-opts{grid-template-columns:1fr;} }
        .ai-draft-opt { display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:8px;font-size:12.5px; }
        .ai-draft-opt-correct { background:rgba(16,185,129,.1);color:#34d399;font-weight:600; }
        .ai-draft-opt-dark  { background:rgba(255,255,255,.04);color:rgba(255,255,255,.55); }
        .ai-draft-opt-light { background:#f9fafb;color:#4b5563; }
        .ai-opt-l {
          width:19px;height:19px;border-radius:5px;flex-shrink:0;
          background:rgba(99,102,241,.12);color:#818cf8;
          font-size:9.5px;font-weight:800;display:flex;align-items:center;justify-content:center;
        }

        .ai-edit-fields { display:flex;flex-direction:column;gap:8px; }

        .ai-draft-actions { display:flex;gap:8px;border-top:1px solid rgba(255,255,255,.05);padding-top:10px; }
        .ai-act { padding:7px 14px;border-radius:9px;font-size:12.5px;font-weight:600;cursor:pointer;border:none;transition:all .2s; }
        .ai-act-edit  { background:rgba(99,102,241,.12);color:#818cf8; }
        .ai-act-edit:hover  { background:rgba(99,102,241,.22);transform:scale(1.05); }
        .ai-act-save  { background:rgba(16,185,129,.12);color:#34d399; }
        .ai-act-save:hover  { background:rgba(16,185,129,.22); }
        .ai-act-del   { background:rgba(239,68,68,.12);color:#f87171; }
        .ai-act-del:hover   { background:rgba(239,68,68,.22);transform:scale(1.05); }
        .ai-act-ghost { background:rgba(255,255,255,.07);color:rgba(255,255,255,.5); }
        .ai-act-ghost:hover { background:rgba(255,255,255,.12); }

        .ai-approve-btn {
          padding:13px 28px;border-radius:13px;font-size:15px;font-weight:800;
          background:linear-gradient(135deg,#059669,#0891b2);color:#fff;border:none;
          cursor:pointer;transition:all .25s;
          box-shadow:0 4px 18px rgba(5,150,105,.35);align-self:flex-start;
        }
        .ai-approve-btn:hover { transform:translateY(-2px);box-shadow:0 8px 28px rgba(5,150,105,.5); }

        .t-dark  { color:#f1f5f9; }
        .t-light { color:#1f2937; }
        .t-muted-dark  { color:rgba(255,255,255,.4); }
        .t-muted-light { color:#6b7280; }
      `}</style>
    </div>
  );
};

export default TeacherAiGenerator;
