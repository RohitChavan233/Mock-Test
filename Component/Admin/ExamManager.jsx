import React, { useEffect, useState } from "react";
import api from "../Api/axios";

const ExamManager = ({ isDark }) => {
  const [exams, setExams] = useState([]);
  const [name, setName] = useState("");
  const [editExam, setEditExam] = useState(null);

  const loadExams = async () => {
    const res = await api.get("/admin/exams");
    setExams(res.data);
  };

  useEffect(() => { loadExams(); }, []);

  const submit = async () => {
    if (!name.trim()) { alert("Exam name required"); return; }
    if (editExam) {
      await api.put(`/admin/exams/${editExam.id}`, { name });
    } else {
      await api.post("/admin/exams", { name });
    }
    setName(""); setEditExam(null); loadExams();
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this exam?")) return;
    await api.delete(`/admin/exams/${id}`);
    loadExams();
  };

  const d = isDark;

  return (
    <div className="mgr">
      {/* Form */}
      <div className={`mgr-card ${d ? "mgr-card-dark" : "mgr-card-light"}`} style={{ "--accent": "#6366f1", "--glow": "rgba(99,102,241,.3)" }}>
        <div className="mgr-card-header">
          <span className="mgr-card-icon">📝</span>
          <span className={`mgr-card-title ${d ? "t-dark" : "t-light"}`}>
            {editExam ? "Update Exam" : "Add New Exam"}
          </span>
        </div>
        <div className="mgr-row">
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            onKeyDown={e => e.key === "Enter" && submit()}
            placeholder="Exam name (e.g. SSC CGL, UPSC...)"
            className={`mgr-input ${d ? "mgr-input-dark" : "mgr-input-light"}`}
            style={{ "--focus": "#6366f1" }}
          />
          <button onClick={submit} className="mgr-btn" style={{ background: "linear-gradient(135deg,#6366f1,#06b6d4)", boxShadow: "0 4px 16px rgba(99,102,241,.4)" }}>
            {editExam ? "✏️ Update" : "➕ Add Exam"}
          </button>
          {editExam && (
            <button onClick={() => { setEditExam(null); setName(""); }} className={`mgr-ghost ${d ? "mgr-ghost-dark" : "mgr-ghost-light"}`}>
              Cancel
            </button>
          )}
        </div>
      </div>

      {/* List header */}
      <div className="mgr-list-hdr">
        <span className={`mgr-list-title ${d ? "t-dark" : "t-light"}`}>All Exams</span>
        <span className="mgr-count" style={{ background: "rgba(99,102,241,.12)", color: "#818cf8" }}>{exams.length} total</span>
      </div>

      {exams.length === 0 && (
        <div className={`mgr-empty ${d ? "mgr-empty-dark" : "mgr-empty-light"}`}>
          <span className="mgr-empty-icon">📭</span>
          <p>No exams yet — add one above!</p>
        </div>
      )}

      <div className="mgr-list">
        {exams.map((exam, i) => (
          <div key={exam.id} className={`mgr-item ${d ? "mgr-item-dark" : "mgr-item-light"}`} style={{ "--delay": `${i * 0.045}s`, "--hover-border": "#6366f1", "--hover-glow": "rgba(99,102,241,.12)" }}>
            <div className="mgr-item-l">
              <span className="mgr-num" style={{ background: "rgba(99,102,241,.12)", color: "#818cf8" }}>{i + 1}</span>
              <span className={`mgr-name ${d ? "t-dark" : "t-light"}`}>{exam.name}</span>
            </div>
            <div className="mgr-actions">
              <button
                className="mgr-edit"
                style={{ "--ec": "#6366f1" }}
                onClick={() => { setEditExam(exam); setName(exam.name); }}
              >✏️ Edit</button>
              <button className="mgr-del" onClick={() => remove(exam.id)}>🗑️ Delete</button>
            </div>
          </div>
        ))}
      </div>

      <SharedStyles isDark={isDark} />
    </div>
  );
};

export const SharedStyles = ({ isDark }) => (
  <style>{`
    .mgr { display:flex;flex-direction:column;gap:18px;max-width:700px;margin:0 auto; }

    .mgr-card {
      border-radius:16px;padding:20px;
      transition:box-shadow .3s;
    }
    .mgr-card-dark  {
      background:rgba(255,255,255,.04);
      border:1.5px solid rgba(255,255,255,.08);
      box-shadow:0 4px 24px rgba(0,0,0,.3);
    }
    .mgr-card-light {
      background:linear-gradient(135deg,rgba(99,102,241,.04),rgba(6,182,212,.03));
      border:1.5px solid rgba(99,102,241,.14);
    }
    .mgr-card:hover { box-shadow:0 6px 32px var(--glow,rgba(99,102,241,.2)); }

    .mgr-card-header { display:flex;align-items:center;gap:10px;margin-bottom:16px; }
    .mgr-card-icon   { font-size:22px; }
    .mgr-card-title  { font-size:15px;font-weight:700; }

    .mgr-row { display:flex;gap:10px;flex-wrap:wrap; }

    .mgr-input {
      flex:1;min-width:180px;
      padding:10px 14px;border-radius:11px;font-size:14px;
      outline:none;transition:border .2s,box-shadow .2s;
      font-family:inherit;
    }
    .mgr-input-dark {
      background:rgba(255,255,255,.06);
      border:1.5px solid rgba(255,255,255,.1);
      color:#f1f5f9;
    }
    .mgr-input-dark::placeholder { color:rgba(255,255,255,.3); }
    .mgr-input-dark:focus { border-color:var(--focus,#6366f1);box-shadow:0 0 0 3px rgba(99,102,241,.2); }
    .mgr-input-light {
      background:#fff;
      border:1.5px solid rgba(99,102,241,.18);
      color:#1f2937;
    }
    .mgr-input-light::placeholder { color:#9ca3af; }
    .mgr-input-light:focus { border-color:var(--focus,#6366f1);box-shadow:0 0 0 3px rgba(99,102,241,.12); }

    .mgr-btn {
      padding:10px 20px;border-radius:11px;font-size:13.5px;font-weight:700;
      color:#fff;border:none;cursor:pointer;white-space:nowrap;
      transition:transform .2s,box-shadow .2s,filter .2s;
    }
    .mgr-btn:hover { transform:translateY(-2px);filter:brightness(1.1); }
    .mgr-btn:active { transform:translateY(0); }
    .mgr-btn:disabled { opacity:.5;cursor:not-allowed;transform:none; }

    .mgr-ghost {
      padding:10px 16px;border-radius:11px;font-size:13.5px;font-weight:500;
      cursor:pointer;transition:all .2s;white-space:nowrap;border:1.5px solid;
    }
    .mgr-ghost-dark  { background:transparent;color:rgba(255,255,255,.5);border-color:rgba(255,255,255,.12); }
    .mgr-ghost-dark:hover  { background:rgba(255,255,255,.07);color:rgba(255,255,255,.8); }
    .mgr-ghost-light { background:transparent;color:#6b7280;border-color:#e5e7eb; }
    .mgr-ghost-light:hover { background:#f9fafb;color:#374151; }

    .mgr-list-hdr { display:flex;align-items:center;justify-content:space-between;padding:0 2px; }
    .mgr-list-title { font-size:13.5px;font-weight:700; }
    .mgr-count { font-size:11px;font-weight:700;padding:3px 10px;border-radius:20px; }

    .mgr-empty {
      text-align:center;padding:40px 20px;border-radius:14px;
      border:1.5px dashed;
    }
    .mgr-empty-dark  { background:rgba(255,255,255,.02);border-color:rgba(255,255,255,.1);color:rgba(255,255,255,.35); }
    .mgr-empty-light { background:rgba(99,102,241,.03);border-color:rgba(99,102,241,.2);color:#9ca3af; }
    .mgr-empty-icon  { font-size:34px;display:block;margin-bottom:10px; }
    .mgr-empty p     { font-size:13.5px; }

    .mgr-list { display:flex;flex-direction:column;gap:8px; }

    .mgr-item {
      display:flex;align-items:center;justify-content:space-between;
      padding:13px 16px;border-radius:13px;
      border:1.5px solid;
      transition:all .22s;
      animation:itemIn .35s ease both;
      animation-delay:var(--delay,0s);
    }
    @keyframes itemIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }

    .mgr-item-dark {
      background:rgba(255,255,255,.04);
      border-color:rgba(255,255,255,.07);
    }
    .mgr-item-dark:hover {
      background:rgba(255,255,255,.07);
      border-color:rgba(var(--hover-border,99,102,241),.35);
      box-shadow:0 4px 20px var(--hover-glow,rgba(99,102,241,.15));
      transform:translateY(-2px);
    }
    .mgr-item-light {
      background:#fff;
      border-color:rgba(99,102,241,.1);
      box-shadow:0 2px 8px rgba(99,102,241,.04);
    }
    .mgr-item-light:hover {
      border-color:rgba(99,102,241,.3);
      box-shadow:0 6px 22px var(--hover-glow,rgba(99,102,241,.12));
      transform:translateY(-2px);
    }

    .mgr-item-l { display:flex;align-items:center;gap:12px; }
    .mgr-num {
      width:27px;height:27px;border-radius:8px;
      font-size:12px;font-weight:800;
      display:flex;align-items:center;justify-content:center;flex-shrink:0;
    }
    .mgr-name  { font-size:14px;font-weight:600; }

    .mgr-actions { display:flex;gap:7px; }

    .mgr-edit {
      padding:6px 12px;border-radius:8px;font-size:12px;font-weight:600;
      cursor:pointer;border:none;transition:all .2s;
      background:rgba(99,102,241,.12);color:#818cf8;
    }
    .mgr-edit:hover { background:rgba(99,102,241,.22);transform:scale(1.05); }

    .mgr-del {
      padding:6px 12px;border-radius:8px;font-size:12px;font-weight:600;
      cursor:pointer;border:none;transition:all .2s;
      background:rgba(239,68,68,.12);color:#f87171;
    }
    .mgr-del:hover { background:rgba(239,68,68,.22);transform:scale(1.05); }

    /* Select */
    .mgr-select {
      width:100%;padding:10px 14px;border-radius:11px;font-size:14px;
      outline:none;cursor:pointer;transition:border .2s;font-family:inherit;
    }
    .mgr-select-dark {
      background:rgba(255,255,255,.06);
      border:1.5px solid rgba(255,255,255,.1);
      color:#f1f5f9;
    }
    .mgr-select-dark:focus { border-color:var(--focus,#6366f1);box-shadow:0 0 0 3px rgba(99,102,241,.2); }
    .mgr-select-light {
      background:#fff;border:1.5px solid rgba(99,102,241,.18);color:#1f2937;
    }
    .mgr-select-light:focus { border-color:var(--focus,#6366f1);box-shadow:0 0 0 3px rgba(99,102,241,.12); }
    .mgr-select:disabled { opacity:.5;cursor:not-allowed; }

    .mgr-label { display:block;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;margin-bottom:6px; }
    .mgr-label-dark  { color:rgba(255,255,255,.4); }
    .mgr-label-light { color:#6b7280; }

    .mgr-grid-2 { display:grid;grid-template-columns:1fr 1fr;gap:12px; }
    @media(max-width:500px){ .mgr-grid-2{ grid-template-columns:1fr; } }

    /* Typography helpers */
    .t-dark  { color:#f1f5f9; }
    .t-light { color:#1f2937; }
    .t-muted-dark  { color:rgba(255,255,255,.5); }
    .t-muted-light { color:#6b7280; }
  `}</style>
);

export default ExamManager;
