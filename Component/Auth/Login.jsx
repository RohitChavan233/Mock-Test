import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import api from "../Api/axios";

const Login = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading,  setLoading]  = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [error,    setError]    = useState("");

  /* ── Dark mode — shared with rest of the app ── */
  const [dark, setDark] = useState(() => localStorage.getItem("theme") !== "light");
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(p => ({ ...p, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await api.post("/auth/login", formData);
      localStorage.setItem("token",  res.data.token);
      localStorage.setItem("role",   res.data.role);
      localStorage.setItem("name",   res.data.name);
      localStorage.setItem("userId", res.data.id);
      navigate(res.data.role === "ADMIN" ? "/admin" : "/home");
    } catch {
      setError(t("auth.invalidLogin", "Invalid email or password. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');
        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; font-family:'Plus Jakarta Sans',sans-serif; }

        /* ══════════════════════ ROOT ══════════════════════ */
        .li-root {
          position:relative; min-height:100vh; overflow:hidden;
          background:#f0edff; color:#111827;
          transition:background .4s, color .4s;
        }
        html.dark .li-root { background:#0d0b1e; color:#f1f5f9; }

        /* ══ Orbs ══ */
        .li-orb { position:fixed;border-radius:50%;pointer-events:none;z-index:0;filter:blur(100px); }
        .li-o1 { width:500px;height:500px;top:-150px;left:-100px;animation:liOrb 16s ease-in-out infinite; }
        .li-o2 { width:380px;height:380px;bottom:-80px;right:-80px;animation:liOrb 20s ease-in-out infinite 4s; }
        .li-o3 { width:260px;height:260px;top:45%;left:42%;animation:liOrb 11s ease-in-out infinite 2s reverse; }
        /* Light orbs */
        .li-root:not(.li-dark) .li-o1 { background:rgba(99,102,241,0.14); }
        .li-root:not(.li-dark) .li-o2 { background:rgba(168,85,247,0.12); }
        .li-root:not(.li-dark) .li-o3 { background:rgba(52,211,153,0.09); }
        /* Dark orbs */
        .li-root.li-dark .li-o1 { background:rgba(99,102,241,0.20); }
        .li-root.li-dark .li-o2 { background:rgba(168,85,247,0.16); }
        .li-root.li-dark .li-o3 { background:rgba(236,72,153,0.13); }
        @keyframes liOrb { 0%,100%{transform:translateY(0) scale(1)} 50%{transform:translateY(-50px) scale(1.07)} }

        /* ══ Grid ══ */
        .li-grid { position:fixed;inset:0;z-index:0;pointer-events:none; }
        .li-root:not(.li-dark) .li-grid {
          background-image:linear-gradient(rgba(99,102,241,.04) 1px,transparent 1px),
                           linear-gradient(90deg,rgba(99,102,241,.04) 1px,transparent 1px);
          background-size:48px 48px;
        }
        .li-root.li-dark .li-grid {
          background-image:linear-gradient(rgba(255,255,255,.025) 1px,transparent 1px),
                           linear-gradient(90deg,rgba(255,255,255,.025) 1px,transparent 1px);
          background-size:48px 48px;
        }

        /* ══ Particles ══ */
        .li-ptcls { position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden; }
        .li-ptcl {
          position:absolute;border-radius:50%;
          width:calc(2px + var(--i,0)*.3px);height:calc(2px + var(--i,0)*.3px);
          left:calc(var(--i,0)*6.8% + 1%);bottom:-8px;
          animation:liPtUp calc(10s + var(--i,0)*.5s) linear calc(var(--i,0)*.5s) infinite;
        }
        .li-root:not(.li-dark) .li-ptcl { background:rgba(99,102,241,calc(.07 + var(--i,0)*.008)); }
        .li-root.li-dark .li-ptcl       { background:rgba(255,255,255,calc(.06 + var(--i,0)*.01)); }
        @keyframes liPtUp {
          0%{transform:translateY(0);opacity:0} 10%{opacity:1} 85%{opacity:.25} 100%{transform:translateY(-105vh);opacity:0}
        }

        /* ══ Layout ══ */
        .li-layout { position:relative;z-index:10;display:flex;min-height:100vh; }

        /* ═══════════════ LEFT PANEL ═══════════════ */
        .li-left {
          flex:1; display:flex; align-items:center; justify-content:center;
          padding:60px 48px;
          animation:liSlL .7s cubic-bezier(.4,0,.2,1) both;
        }
        .li-root:not(.li-dark) .li-left { border-right:1px solid rgba(99,102,241,0.10); }
        .li-root.li-dark  .li-left { border-right:1px solid rgba(255,255,255,0.06); }
        @keyframes liSlL { from{opacity:0;transform:translateX(-30px)} to{opacity:1;transform:translateX(0)} }

        .li-left-inner { max-width:420px; width:100%; }

        /* Brand badge */
        .li-brand {
          display:inline-flex; align-items:center; gap:10px;
          padding:8px 18px; border-radius:30px; margin-bottom:36px;
          animation:liFDown .5s ease .1s both;
        }
        .li-root:not(.li-dark) .li-brand { background:rgba(99,102,241,0.08);border:1px solid rgba(99,102,241,0.20); }
        .li-root.li-dark  .li-brand { background:rgba(99,102,241,0.12);border:1px solid rgba(99,102,241,0.28); }
        @keyframes liFDown { from{opacity:0;transform:translateY(-10px)} to{opacity:1;transform:translateY(0)} }
        .li-brand-ico { font-size:20px; }
        .li-brand-txt {
          font-size:14px; font-weight:800; letter-spacing:-.01em;
          background:linear-gradient(90deg,#6366f1,#8b5cf6);
          -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;
        }

        /* Headline */
        .li-headline {
          font-size:clamp(42px,5vw,64px); font-weight:900;
          letter-spacing:-.04em; line-height:1.05; margin-bottom:18px;
          animation:liFUp .6s ease .15s both;
        }
        .li-root:not(.li-dark) .li-headline { color:#1e1b4b; }
        .li-root.li-dark  .li-headline { color:#f8fafc; }
        @keyframes liFUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
        .li-hl-grad {
          background:linear-gradient(135deg,#6366f1,#8b5cf6,#06b6d4);
          -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;
        }

        .li-tagline {
          font-size:15px; line-height:1.65; margin-bottom:28px; max-width:340px;
          animation:liFUp .6s ease .22s both;
        }
        .li-root:not(.li-dark) .li-tagline { color:#4b5563; }
        .li-root.li-dark  .li-tagline { color:rgba(255,255,255,0.50); }

        /* Pill chips */
        .li-pills { display:flex;flex-wrap:wrap;gap:8px;margin-bottom:36px;animation:liFUp .6s ease .28s both; }
        .li-pill {
          font-size:11.5px; font-weight:600; padding:5px 12px; border-radius:20px; transition:all .2s;
        }
        .li-root:not(.li-dark) .li-pill { background:rgba(99,102,241,0.07);border:1px solid rgba(99,102,241,0.16);color:#4338ca; }
        .li-root:not(.li-dark) .li-pill:hover { background:rgba(99,102,241,0.14);border-color:rgba(99,102,241,0.32);color:#3730a3; }
        .li-root.li-dark  .li-pill { background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.10);color:rgba(255,255,255,0.65); }
        .li-root.li-dark  .li-pill:hover { background:rgba(99,102,241,0.15);border-color:rgba(99,102,241,0.32);color:#a5b4fc; }

        /* Deco card */
        .li-deco {
          border-radius:18px; padding:18px 20px; backdrop-filter:blur(20px);
          animation:liFUp .6s ease .35s both;
        }
        .li-root:not(.li-dark) .li-deco { background:rgba(255,255,255,0.85);border:1.5px solid rgba(99,102,241,0.12);box-shadow:0 4px 24px rgba(99,102,241,0.08); }
        .li-root.li-dark  .li-deco { background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08); }

        .li-deco-row { display:flex;align-items:center;gap:12px;margin-bottom:16px; }
        .li-deco-av {
          width:38px;height:38px;border-radius:50%;flex-shrink:0;
          background:linear-gradient(135deg,#6366f1,#06b6d4);
          color:#fff;font-size:15px;font-weight:800;
          display:flex;align-items:center;justify-content:center;
        }
        .li-deco-name { font-size:13.5px;font-weight:700; }
        .li-root:not(.li-dark) .li-deco-name { color:#111827; }
        .li-root.li-dark  .li-deco-name { color:#f1f5f9; }
        .li-deco-role { font-size:11px;color:#34d399;margin-top:1px; }
        .li-deco-badge {
          margin-left:auto;padding:3px 10px;border-radius:20px;font-size:10.5px;font-weight:700;
          background:rgba(99,102,241,0.12);color:#6366f1;border:1px solid rgba(99,102,241,0.22);
        }
        html.dark .li-deco-badge { background:rgba(99,102,241,0.20);color:#a5b4fc;border-color:rgba(99,102,241,0.32); }
        .li-deco-stats { display:flex; }
        .li-deco-stat {
          flex:1;text-align:center;padding:8px 0;
          border-right:1px solid;
        }
        .li-root:not(.li-dark) .li-deco-stat { border-right-color:rgba(99,102,241,0.10); }
        .li-root.li-dark  .li-deco-stat { border-right-color:rgba(255,255,255,0.06); }
        .li-deco-stat:last-child { border-right:none; }
        .li-deco-stat span { display:block;font-size:18px;font-weight:800; }
        .li-root:not(.li-dark) .li-deco-stat span { color:#111827; }
        .li-root.li-dark  .li-deco-stat span { color:#f1f5f9; }
        .li-deco-stat small { font-size:10px;text-transform:uppercase;letter-spacing:.06em; }
        .li-root:not(.li-dark) .li-deco-stat small { color:#9ca3af; }
        .li-root.li-dark  .li-deco-stat small { color:rgba(255,255,255,0.40); }

        /* ═══════════════ RIGHT PANEL ═══════════════ */
        .li-right {
          width:500px; flex-shrink:0;
          display:flex; align-items:center; justify-content:center;
          padding:40px 40px;
          animation:liSlR .7s cubic-bezier(.4,0,.2,1) .08s both;
        }
        @keyframes liSlR { from{opacity:0;transform:translateX(30px)} to{opacity:1;transform:translateX(0)} }

        /* Theme toggle in top-right */
        .li-toggle-wrap { position:fixed; top:18px; right:20px; z-index:200; }
        .li-toggle {
          width:42px;height:42px;border-radius:50%;border:none;cursor:pointer;font-size:18px;
          display:flex;align-items:center;justify-content:center;transition:all .25s;
        }
        .li-root:not(.li-dark) .li-toggle { background:rgba(99,102,241,0.08);box-shadow:0 2px 12px rgba(99,102,241,0.12); }
        .li-root.li-dark  .li-toggle { background:rgba(255,255,255,0.09); }
        .li-toggle:hover { transform:scale(1.15) rotate(20deg); box-shadow:0 0 16px rgba(99,102,241,0.4); }

        /* ── Form card ── */
        .li-card {
          width:100%; max-width:400px;
          backdrop-filter:blur(28px) saturate(160%);
          border-radius:24px; padding:36px 32px;
          display:flex; flex-direction:column; gap:20px;
        }
        .li-root:not(.li-dark) .li-card {
          background:rgba(255,255,255,0.96);
          border:1.5px solid rgba(99,102,241,0.12);
          box-shadow:0 20px 60px rgba(99,102,241,0.12), inset 0 1px 0 rgba(255,255,255,0.9);
        }
        .li-root.li-dark .li-card {
          background:rgba(15,12,35,0.88);
          border:1px solid rgba(255,255,255,0.09);
          box-shadow:0 24px 64px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.06);
        }

        /* Card header */
        .li-card-hdr { display:flex;align-items:center;gap:14px; }
        .li-card-ico {
          font-size:26px;width:52px;height:52px;border-radius:15px;flex-shrink:0;
          display:flex;align-items:center;justify-content:center;
          background:rgba(99,102,241,0.12);border:1.5px solid rgba(99,102,241,0.28);
          box-shadow:0 0 20px rgba(99,102,241,0.20);
          animation:liIcoSpin .8s cubic-bezier(.34,1.56,.64,1);
        }
        @keyframes liIcoSpin { from{transform:rotate(-180deg) scale(0)} to{transform:rotate(0) scale(1)} }
        .li-card-title { font-size:22px;font-weight:800;letter-spacing:-.02em; }
        .li-root:not(.li-dark) .li-card-title { color:#111827; }
        .li-root.li-dark  .li-card-title { color:#f8fafc; }
        .li-card-sub { font-size:12px;margin-top:2px; }
        .li-root:not(.li-dark) .li-card-sub { color:#6b7280; }
        .li-root.li-dark  .li-card-sub { color:rgba(255,255,255,0.40); }

        /* Error */
        .li-error {
          padding:11px 14px;border-radius:11px;font-size:13px;font-weight:500;
          background:rgba(239,68,68,0.10);border:1px solid rgba(239,68,68,0.25);color:#ef4444;
          display:flex;align-items:center;gap:8px;animation:liShake .4s ease;
        }
        html.dark .li-error { color:#fca5a5; }
        @keyframes liShake {
          0%,100%{transform:translateX(0)} 20%{transform:translateX(-6px)} 40%{transform:translateX(6px)}
          60%{transform:translateX(-4px)} 80%{transform:translateX(4px)}
        }

        /* Fields */
        .li-field { display:flex;flex-direction:column;gap:8px; }
        .li-label {
          font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;
        }
        .li-root:not(.li-dark) .li-label { color:#6b7280; }
        .li-root.li-dark  .li-label { color:rgba(255,255,255,0.45); }

        .li-iw { position:relative;display:flex;align-items:center; }
        .li-iico { position:absolute;left:14px;font-size:15px;pointer-events:none;z-index:1; }

        .li-input {
          width:100%;padding:12px 14px 12px 42px;
          border-radius:12px;font-size:14px;font-weight:500;outline:none;
          transition:border .2s,box-shadow .2s,background .2s;font-family:inherit;
        }
        .li-root:not(.li-dark) .li-input {
          background:#f8f7ff;border:1.5px solid rgba(99,102,241,0.16);color:#111827;
        }
        .li-root:not(.li-dark) .li-input::placeholder { color:#9ca3af; }
        .li-root:not(.li-dark) .li-input:focus {
          border-color:#6366f1;background:#fff;box-shadow:0 0 0 3px rgba(99,102,241,0.12);
        }
        .li-root.li-dark .li-input {
          background:rgba(255,255,255,0.06);border:1.5px solid rgba(255,255,255,0.10);color:#f1f5f9;
        }
        .li-root.li-dark .li-input::placeholder { color:rgba(255,255,255,0.25); }
        .li-root.li-dark .li-input:focus {
          border-color:#6366f1;background:rgba(99,102,241,0.08);box-shadow:0 0 0 3px rgba(99,102,241,0.20);
        }

        .li-eye {
          position:absolute;right:14px;font-size:15px;
          background:none;border:none;cursor:pointer;padding:4px;transition:opacity .2s;line-height:1;
        }
        .li-root:not(.li-dark) .li-eye { color:#9ca3af; }
        .li-root:not(.li-dark) .li-eye:hover { color:#4338ca; }
        .li-root.li-dark  .li-eye { color:rgba(255,255,255,0.40); }
        .li-root.li-dark  .li-eye:hover { color:rgba(255,255,255,0.80); }

        /* Submit */
        .li-btn {
          width:100%;padding:13px;border-radius:13px;font-size:15px;font-weight:800;
          color:#fff;border:none;cursor:pointer;
          background:linear-gradient(135deg,#6366f1,#8b5cf6,#06b6d4);
          box-shadow:0 4px 20px rgba(99,102,241,0.40);
          display:flex;align-items:center;justify-content:center;gap:8px;
          transition:all .25s;letter-spacing:.01em;
        }
        .li-btn:hover:not(:disabled) { transform:translateY(-2px);box-shadow:0 8px 30px rgba(99,102,241,0.55);filter:brightness(1.08); }
        .li-btn:active:not(:disabled) { transform:translateY(0); }
        .li-btn:disabled { opacity:.7;cursor:not-allowed; }
        .li-spinner {
          width:16px;height:16px;border-radius:50%;flex-shrink:0;
          border:2.5px solid rgba(255,255,255,0.25);border-top-color:#fff;
          animation:liSpin .7s linear infinite;
        }
        @keyframes liSpin { to{transform:rotate(360deg)} }

        /* Divider */
        .li-div { display:flex;align-items:center;gap:10px; }
        .li-div-line { flex:1;height:1px; }
        .li-root:not(.li-dark) .li-div-line { background:rgba(99,102,241,0.12); }
        .li-root.li-dark  .li-div-line { background:rgba(255,255,255,0.08); }
        .li-div small { font-size:11.5px;white-space:nowrap; }
        .li-root:not(.li-dark) .li-div small { color:#9ca3af; }
        .li-root.li-dark  .li-div small { color:rgba(255,255,255,0.35); }

        /* Link button */
        .li-link-btn {
          display:block;text-align:center;padding:12px;border-radius:13px;
          font-size:14px;font-weight:700;text-decoration:none;transition:all .25s;
        }
        .li-root:not(.li-dark) .li-link-btn {
          color:#4338ca;border:1.5px solid rgba(99,102,241,0.18);
          background:rgba(99,102,241,0.04);
        }
        .li-root:not(.li-dark) .li-link-btn:hover {
          background:rgba(99,102,241,0.10);border-color:rgba(99,102,241,0.38);
        }
        .li-root.li-dark .li-link-btn {
          color:rgba(255,255,255,0.65);border:1.5px solid rgba(255,255,255,0.10);
          background:rgba(255,255,255,0.04);
        }
        .li-root.li-dark .li-link-btn:hover {
          border-color:rgba(99,102,241,0.40);color:#a5b4fc;background:rgba(99,102,241,0.08);
        }

        /* ── Responsive ── */
        @media(max-width:900px){
          .li-left { display:none; }
          .li-right { width:100%;padding:32px 20px; }
          .li-card { max-width:100%; }
        }
        @media(max-width:480px){
          .li-right { padding:24px 14px; }
          .li-card { padding:28px 20px;gap:16px; }
          .li-card-title { font-size:19px; }
        }
      `}</style>

      <div className={`li-root${dark ? " li-dark" : ""}`}>
        {/* Background */}
        <div className="li-orb li-o1" />
        <div className="li-orb li-o2" />
        <div className="li-orb li-o3" />
        <div className="li-grid" />
        <div className="li-ptcls">
          {[...Array(14)].map((_, i) => (
            <span key={i} className="li-ptcl" style={{ "--i": i }} />
          ))}
        </div>

        {/* Theme toggle — top right */}
        <div className="li-toggle-wrap">
          <button className="li-toggle" onClick={() => setDark(d => !d)} title="Toggle theme">
            {dark ? "🌙" : "☀️"}
          </button>
        </div>

        <div className="li-layout">

          {/* ── Left panel ── */}
          <div className="li-left">
            <div className="li-left-inner">
              <div className="li-brand">
                <span className="li-brand-ico">🎓</span>
                <span className="li-brand-txt">ExamPrep</span>
              </div>

              <h1 className="li-headline">
                Welcome<br />
                <span className="li-hl-grad">Back.</span>
              </h1>

              <p className="li-tagline">
                Your knowledge journey continues here. Sign in and pick up exactly where you left off.
              </p>

              <div className="li-pills">
                {["📝 Exam Management", "🤖 AI Generator", "📊 Analytics", "🔒 Secure"].map(f => (
                  <span key={f} className="li-pill">{f}</span>
                ))}
              </div>

              <div className="li-deco">
                <div className="li-deco-row">
                  <div className="li-deco-av">S</div>
                  <div>
                    <div className="li-deco-name">System Admin</div>
                    <div className="li-deco-role">● Active session</div>
                  </div>
                  <span className="li-deco-badge">Admin</span>
                </div>
                <div className="li-deco-stats">
                  {[["142","Questions"],["18","Exams"],["6","Subjects"]].map(([n,l]) => (
                    <div key={l} className="li-deco-stat"><span>{n}</span><small>{l}</small></div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ── Right: form ── */}
          <div className="li-right">
            <form className="li-card" onSubmit={handleSubmit} noValidate>

              <div className="li-card-hdr">
                <div className="li-card-ico">⚡</div>
                <div>
                  <h2 className="li-card-title">Sign In</h2>
                  <p className="li-card-sub">Access your dashboard</p>
                </div>
              </div>

              {error && (
                <div className="li-error">⚠️ {error}</div>
              )}

              {/* Email */}
              <div className="li-field">
                <label className="li-label">Email Address</label>
                <div className="li-iw">
                  <span className="li-iico">✉️</span>
                  <input type="email" name="email" value={formData.email}
                    onChange={handleChange} placeholder="you@example.com"
                    className="li-input" required autoComplete="email" />
                </div>
              </div>

              {/* Password */}
              <div className="li-field">
                <label className="li-label">Password</label>
                <div className="li-iw">
                  <span className="li-iico">🔑</span>
                  <input type={showPass ? "text" : "password"} name="password"
                    value={formData.password} onChange={handleChange}
                    placeholder="Enter your password"
                    className="li-input" required autoComplete="current-password" />
                  <button type="button" className="li-eye"
                    onClick={() => setShowPass(s => !s)} tabIndex={-1}>
                    {showPass ? "🙈" : "👁️"}
                  </button>
                </div>
              </div>

              <button type="submit" className="li-btn" disabled={loading}>
                {loading
                  ? <><span className="li-spinner" /> Signing in…</>
                  : <>Sign In →</>
                }
              </button>

              <div className="li-div">
                <span className="li-div-line" />
                <small>Don't have an account?</small>
                <span className="li-div-line" />
              </div>

              <Link to="/register" className="li-link-btn">
                Create Account
              </Link>

            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;