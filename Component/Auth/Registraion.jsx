import React, { useState, useEffect } from "react";
import api from "../Api/axios";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Registration = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name:"", email:"", phone:"", password:"" });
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
      await api.post("/auth/register", formData);
      navigate("/login");
    } catch (err) {
      setError(err.response?.data || t("auth.registerFail","Registration failed. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  const FIELDS = [
    { name:"name",     label:"Full Name",     type:"text",     icon:"👤", ph:"John Doe",              ac:"name"         },
    { name:"email",    label:"Email Address", type:"email",    icon:"✉️", ph:"john@example.com",      ac:"email"        },
    { name:"phone",    label:"Phone Number",  type:"tel",      icon:"📱", ph:"+91 00000 00000",        ac:"tel"          },
    { name:"password", label:"Password",      type:"password", icon:"🔑", ph:"Create a strong password",ac:"new-password" },
  ];

  const STEPS = [
    ["01","Create Account","Fill in your details below to get started"],
    ["02","Instant Access","Your dashboard unlocks the moment you register"],
    ["03","Start Practising","Take tests, track progress, beat every exam"],
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');
        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; font-family:'Plus Jakarta Sans',sans-serif; }

        /* ══ Root ══ */
        .rg-root {
          position:relative; min-height:100vh; overflow:hidden;
          transition:background .4s, color .4s;
        }
        .rg-root:not(.rg-dark) { background:#f4f0ff; color:#111827; }
        .rg-root.rg-dark       { background:#0d0b1e; color:#f1f5f9; }

        /* ══ Orbs ══ */
        .rg-orb { position:fixed;border-radius:50%;pointer-events:none;z-index:0;filter:blur(100px); }
        .rg-o1 { width:500px;height:500px;top:-150px;right:-60px;animation:rgOrb 16s ease-in-out infinite; }
        .rg-o2 { width:380px;height:380px;bottom:-80px;left:-80px;animation:rgOrb 20s ease-in-out infinite 4s; }
        .rg-o3 { width:260px;height:260px;top:50%;right:28%;animation:rgOrb 11s ease-in-out infinite 2s reverse; }
        .rg-root:not(.rg-dark) .rg-o1 { background:rgba(124,58,237,0.12); }
        .rg-root:not(.rg-dark) .rg-o2 { background:rgba(236,72,153,0.10); }
        .rg-root:not(.rg-dark) .rg-o3 { background:rgba(99,102,241,0.09); }
        .rg-root.rg-dark .rg-o1 { background:rgba(124,58,237,0.18); }
        .rg-root.rg-dark .rg-o2 { background:rgba(236,72,153,0.14); }
        .rg-root.rg-dark .rg-o3 { background:rgba(99,102,241,0.12); }
        @keyframes rgOrb { 0%,100%{transform:translateY(0) scale(1)} 50%{transform:translateY(-50px) scale(1.07)} }

        /* ══ Grid ══ */
        .rg-grid { position:fixed;inset:0;z-index:0;pointer-events:none; }
        .rg-root:not(.rg-dark) .rg-grid {
          background-image:linear-gradient(rgba(124,58,237,.035) 1px,transparent 1px),
                           linear-gradient(90deg,rgba(124,58,237,.035) 1px,transparent 1px);
          background-size:48px 48px;
        }
        .rg-root.rg-dark .rg-grid {
          background-image:linear-gradient(rgba(255,255,255,.025) 1px,transparent 1px),
                           linear-gradient(90deg,rgba(255,255,255,.025) 1px,transparent 1px);
          background-size:48px 48px;
        }

        /* ══ Particles ══ */
        .rg-ptcls { position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden; }
        .rg-ptcl {
          position:absolute;border-radius:50%;
          width:calc(2px + var(--i,0)*.3px);height:calc(2px + var(--i,0)*.3px);
          left:calc(var(--i,0)*6.8% + 1%);bottom:-8px;
          animation:rgPtUp calc(10s + var(--i,0)*.5s) linear calc(var(--i,0)*.5s) infinite;
        }
        .rg-root:not(.rg-dark) .rg-ptcl { background:rgba(124,58,237,calc(.06 + var(--i,0)*.008)); }
        .rg-root.rg-dark .rg-ptcl       { background:rgba(255,255,255,calc(.06 + var(--i,0)*.01)); }
        @keyframes rgPtUp {
          0%{transform:translateY(0);opacity:0} 10%{opacity:1} 85%{opacity:.25} 100%{transform:translateY(-105vh);opacity:0}
        }

        /* ══ Layout ══ */
        .rg-layout { position:relative;z-index:10;display:flex;min-height:100vh; }

        /* Theme toggle */
        .rg-toggle-wrap { position:fixed;top:18px;right:20px;z-index:200; }
        .rg-toggle {
          width:42px;height:42px;border-radius:50%;border:none;cursor:pointer;font-size:18px;
          display:flex;align-items:center;justify-content:center;transition:all .25s;
        }
        .rg-root:not(.rg-dark) .rg-toggle { background:rgba(124,58,237,0.09);box-shadow:0 2px 12px rgba(124,58,237,0.12); }
        .rg-root.rg-dark .rg-toggle { background:rgba(255,255,255,0.09); }
        .rg-toggle:hover { transform:scale(1.15) rotate(20deg);box-shadow:0 0 16px rgba(124,58,237,0.4); }

        /* ═══ LEFT PANEL ═══ */
        .rg-left {
          flex:1;display:flex;align-items:center;justify-content:center;padding:60px 48px;
          animation:rgSlL .7s cubic-bezier(.4,0,.2,1) both;
        }
        .rg-root:not(.rg-dark) .rg-left { border-right:1px solid rgba(124,58,237,0.10); }
        .rg-root.rg-dark  .rg-left { border-right:1px solid rgba(255,255,255,0.06); }
        @keyframes rgSlL { from{opacity:0;transform:translateX(-30px)} to{opacity:1;transform:translateX(0)} }
        .rg-left-inner { max-width:420px;width:100%; }

        /* Brand */
        .rg-brand {
          display:inline-flex;align-items:center;gap:10px;
          padding:8px 18px;border-radius:30px;margin-bottom:36px;
          animation:rgFD .5s ease .1s both;
        }
        .rg-root:not(.rg-dark) .rg-brand { background:rgba(124,58,237,0.08);border:1px solid rgba(124,58,237,0.20); }
        .rg-root.rg-dark  .rg-brand { background:rgba(168,85,247,0.12);border:1px solid rgba(168,85,247,0.28); }
        @keyframes rgFD { from{opacity:0;transform:translateY(-10px)} to{opacity:1;transform:translateY(0)} }
        .rg-brand-ico { font-size:20px; }
        .rg-brand-txt {
          font-size:14px;font-weight:800;
          background:linear-gradient(90deg,#7c3aed,#ec4899);
          -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
        }

        /* Headline */
        .rg-headline {
          font-size:clamp(42px,5vw,64px);font-weight:900;
          letter-spacing:-.04em;line-height:1.05;margin-bottom:18px;
          animation:rgFU .6s ease .15s both;
        }
        .rg-root:not(.rg-dark) .rg-headline { color:#1e1b4b; }
        .rg-root.rg-dark  .rg-headline { color:#f8fafc; }
        @keyframes rgFU { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
        .rg-hl-grad {
          background:linear-gradient(135deg,#7c3aed,#ec4899,#a855f7);
          -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
        }

        .rg-tagline {
          font-size:15px;line-height:1.65;margin-bottom:32px;max-width:340px;
          animation:rgFU .6s ease .22s both;
        }
        .rg-root:not(.rg-dark) .rg-tagline { color:#4b5563; }
        .rg-root.rg-dark  .rg-tagline { color:rgba(255,255,255,0.50); }

        /* Steps */
        .rg-steps { display:flex;flex-direction:column;gap:14px;animation:rgFU .6s ease .30s both; }
        .rg-step { display:flex;align-items:flex-start;gap:14px; }
        .rg-step-num {
          width:34px;height:34px;border-radius:10px;flex-shrink:0;
          font-size:11px;font-weight:900;letter-spacing:.04em;
          display:flex;align-items:center;justify-content:center;
        }
        .rg-root:not(.rg-dark) .rg-step-num { background:rgba(124,58,237,0.10);border:1px solid rgba(124,58,237,0.22);color:#7c3aed; }
        .rg-root.rg-dark  .rg-step-num { background:rgba(168,85,247,0.15);border:1px solid rgba(168,85,247,0.30);color:#c084fc; }
        .rg-step-title { font-size:13.5px;font-weight:700;margin-bottom:2px; }
        .rg-root:not(.rg-dark) .rg-step-title { color:#111827; }
        .rg-root.rg-dark  .rg-step-title { color:#f1f5f9; }
        .rg-step-desc { font-size:12px; }
        .rg-root:not(.rg-dark) .rg-step-desc { color:#6b7280; }
        .rg-root.rg-dark  .rg-step-desc { color:rgba(255,255,255,0.40); }

        /* ═══ RIGHT PANEL ═══ */
        .rg-right {
          width:520px;flex-shrink:0;display:flex;align-items:center;justify-content:center;
          padding:36px 40px;
          animation:rgSlR .7s cubic-bezier(.4,0,.2,1) .08s both;
        }
        @keyframes rgSlR { from{opacity:0;transform:translateX(30px)} to{opacity:1;transform:translateX(0)} }

        /* Card */
        .rg-card {
          width:100%;max-width:420px;backdrop-filter:blur(28px) saturate(160%);
          border-radius:24px;padding:32px 30px;display:flex;flex-direction:column;gap:16px;
        }
        .rg-root:not(.rg-dark) .rg-card {
          background:rgba(255,255,255,0.96);
          border:1.5px solid rgba(124,58,237,0.12);
          box-shadow:0 20px 60px rgba(124,58,237,0.12),inset 0 1px 0 rgba(255,255,255,0.9);
        }
        .rg-root.rg-dark .rg-card {
          background:rgba(15,12,35,0.88);
          border:1px solid rgba(255,255,255,0.09);
          box-shadow:0 24px 64px rgba(0,0,0,0.55),inset 0 1px 0 rgba(255,255,255,0.06);
        }

        .rg-card-hdr { display:flex;align-items:center;gap:14px; }
        .rg-card-ico {
          font-size:24px;width:50px;height:50px;border-radius:15px;flex-shrink:0;
          background:rgba(168,85,247,0.12);border:1.5px solid rgba(168,85,247,0.28);
          box-shadow:0 0 20px rgba(168,85,247,0.20);
          display:flex;align-items:center;justify-content:center;
          animation:rgIcoSpin .8s cubic-bezier(.34,1.56,.64,1);
        }
        @keyframes rgIcoSpin { from{transform:rotate(-180deg) scale(0)} to{transform:rotate(0) scale(1)} }
        .rg-card-title { font-size:21px;font-weight:800;letter-spacing:-.02em; }
        .rg-root:not(.rg-dark) .rg-card-title { color:#111827; }
        .rg-root.rg-dark  .rg-card-title { color:#f8fafc; }
        .rg-card-sub { font-size:12px;margin-top:2px; }
        .rg-root:not(.rg-dark) .rg-card-sub { color:#6b7280; }
        .rg-root.rg-dark  .rg-card-sub { color:rgba(255,255,255,0.40); }

        /* Error */
        .rg-error {
          padding:11px 14px;border-radius:11px;font-size:13px;font-weight:500;
          background:rgba(239,68,68,0.10);border:1px solid rgba(239,68,68,0.25);
          display:flex;align-items:center;gap:8px;animation:rgShake .4s ease;
        }
        .rg-root:not(.rg-dark) .rg-error { color:#dc2626; }
        .rg-root.rg-dark  .rg-error { color:#fca5a5; }
        @keyframes rgShake {
          0%,100%{transform:translateX(0)} 20%{transform:translateX(-6px)} 40%{transform:translateX(6px)}
          60%{transform:translateX(-4px)} 80%{transform:translateX(4px)}
        }

        /* Fields */
        .rg-field { display:flex;flex-direction:column;gap:7px;animation:rgFIn .4s ease both; }
        @keyframes rgFIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }

        .rg-label { font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase; }
        .rg-root:not(.rg-dark) .rg-label { color:#6b7280; }
        .rg-root.rg-dark  .rg-label { color:rgba(255,255,255,0.45); }

        .rg-iw { position:relative;display:flex;align-items:center; }
        .rg-iico { position:absolute;left:13px;font-size:14px;pointer-events:none;z-index:1; }

        .rg-input {
          width:100%;padding:11px 13px 11px 40px;border-radius:11px;
          font-size:13.5px;font-weight:500;outline:none;font-family:inherit;
          transition:border .2s,box-shadow .2s,background .2s;
        }
        .rg-root:not(.rg-dark) .rg-input {
          background:#faf8ff;border:1.5px solid rgba(124,58,237,0.14);color:#111827;
        }
        .rg-root:not(.rg-dark) .rg-input::placeholder { color:#9ca3af; }
        .rg-root:not(.rg-dark) .rg-input:focus {
          border-color:#7c3aed;background:#fff;box-shadow:0 0 0 3px rgba(124,58,237,0.12);
        }
        .rg-root.rg-dark .rg-input {
          background:rgba(255,255,255,0.06);border:1.5px solid rgba(255,255,255,0.10);color:#f1f5f9;
        }
        .rg-root.rg-dark .rg-input::placeholder { color:rgba(255,255,255,0.22); }
        .rg-root.rg-dark .rg-input:focus {
          border-color:#a855f7;background:rgba(168,85,247,0.08);box-shadow:0 0 0 3px rgba(168,85,247,0.20);
        }

        .rg-eye {
          position:absolute;right:13px;font-size:14px;background:none;border:none;
          cursor:pointer;padding:4px;transition:opacity .2s;line-height:1;
        }
        .rg-root:not(.rg-dark) .rg-eye { color:#9ca3af; }
        .rg-root:not(.rg-dark) .rg-eye:hover { color:#7c3aed; }
        .rg-root.rg-dark  .rg-eye { color:rgba(255,255,255,0.40); }
        .rg-root.rg-dark  .rg-eye:hover { color:rgba(255,255,255,0.80); }

        /* Submit */
        .rg-btn {
          width:100%;padding:13px;border-radius:13px;font-size:15px;font-weight:800;
          color:#fff;border:none;cursor:pointer;
          background:linear-gradient(135deg,#7c3aed,#a855f7,#ec4899);
          box-shadow:0 4px 20px rgba(168,85,247,0.40);
          display:flex;align-items:center;justify-content:center;gap:8px;
          transition:all .25s;letter-spacing:.01em;
        }
        .rg-btn:hover:not(:disabled) { transform:translateY(-2px);box-shadow:0 8px 30px rgba(168,85,247,0.55);filter:brightness(1.08); }
        .rg-btn:active:not(:disabled) { transform:translateY(0); }
        .rg-btn:disabled { opacity:.7;cursor:not-allowed; }
        .rg-spinner {
          width:16px;height:16px;border-radius:50%;flex-shrink:0;
          border:2.5px solid rgba(255,255,255,0.25);border-top-color:#fff;
          animation:rgSpin .7s linear infinite;
        }
        @keyframes rgSpin { to{transform:rotate(360deg)} }

        /* Divider */
        .rg-div { display:flex;align-items:center;gap:10px; }
        .rg-div-line { flex:1;height:1px; }
        .rg-root:not(.rg-dark) .rg-div-line { background:rgba(124,58,237,0.12); }
        .rg-root.rg-dark  .rg-div-line { background:rgba(255,255,255,0.08); }
        .rg-div small { font-size:11px;white-space:nowrap; }
        .rg-root:not(.rg-dark) .rg-div small { color:#9ca3af; }
        .rg-root.rg-dark  .rg-div small { color:rgba(255,255,255,0.32); }

        /* Link button */
        .rg-link-btn {
          display:block;text-align:center;padding:12px;border-radius:13px;
          font-size:14px;font-weight:700;text-decoration:none;transition:all .25s;
        }
        .rg-root:not(.rg-dark) .rg-link-btn {
          color:#7c3aed;border:1.5px solid rgba(124,58,237,0.18);background:rgba(124,58,237,0.04);
        }
        .rg-root:not(.rg-dark) .rg-link-btn:hover { background:rgba(124,58,237,0.10);border-color:rgba(124,58,237,0.35); }
        .rg-root.rg-dark .rg-link-btn {
          color:rgba(255,255,255,0.65);border:1.5px solid rgba(255,255,255,0.10);background:rgba(255,255,255,0.04);
        }
        .rg-root.rg-dark .rg-link-btn:hover { border-color:rgba(168,85,247,0.40);color:#d8b4fe;background:rgba(168,85,247,0.08); }

        /* ── Responsive ── */
        @media(max-width:900px){
          .rg-left { display:none; }
          .rg-right { width:100%;padding:32px 20px; }
          .rg-card { max-width:100%; }
        }
        @media(max-width:480px){
          .rg-right { padding:20px 14px; }
          .rg-card { padding:24px 18px;gap:14px; }
          .rg-card-title { font-size:18px; }
        }
      `}</style>

      <div className={`rg-root${dark ? " rg-dark" : ""}`}>
        {/* Background */}
        <div className="rg-orb rg-o1" />
        <div className="rg-orb rg-o2" />
        <div className="rg-orb rg-o3" />
        <div className="rg-grid" />
        <div className="rg-ptcls">
          {[...Array(14)].map((_, i) => (
            <span key={i} className="rg-ptcl" style={{ "--i": i }} />
          ))}
        </div>

        {/* Theme toggle */}
        <div className="rg-toggle-wrap">
          <button className="rg-toggle" onClick={() => setDark(d => !d)} title="Toggle theme">
            {dark ? "🌙" : "☀️"}
          </button>
        </div>

        <div className="rg-layout">

          {/* ── Left panel ── */}
          <div className="rg-left">
            <div className="rg-left-inner">
              <div className="rg-brand">
                <span className="rg-brand-ico">🎓</span>
                <span className="rg-brand-txt">ExamPrep</span>
              </div>

              <h1 className="rg-headline">
                Join<br />
                <span className="rg-hl-grad">The Team.</span>
              </h1>

              <p className="rg-tagline">
                Create your account and unlock the full power of AI-driven exam preparation and question management.
              </p>

              <div className="rg-steps">
                {STEPS.map(([num, title, desc]) => (
                  <div key={num} className="rg-step">
                    <div className="rg-step-num">{num}</div>
                    <div>
                      <div className="rg-step-title">{title}</div>
                      <div className="rg-step-desc">{desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Right: form ── */}
          <div className="rg-right">
            <form className="rg-card" onSubmit={handleSubmit} noValidate>

              <div className="rg-card-hdr">
                <div className="rg-card-ico">✨</div>
                <div>
                  <h2 className="rg-card-title">Create Account</h2>
                  <p className="rg-card-sub">Join ExamPrep today — it's free</p>
                </div>
              </div>

              {error && <div className="rg-error">⚠️ {error}</div>}

              {FIELDS.map(({ name, label, type, icon, ph, ac }, idx) => (
                <div className="rg-field" key={name}
                  style={{ animationDelay: `${idx * .06}s` }}>
                  <label className="rg-label">{label}</label>
                  <div className="rg-iw">
                    <span className="rg-iico">{icon}</span>
                    <input
                      type={name === "password" && showPass ? "text" : type}
                      name={name}
                      value={formData[name]}
                      onChange={handleChange}
                      placeholder={ph}
                      className="rg-input"
                      required
                      autoComplete={ac}
                    />
                    {name === "password" && (
                      <button type="button" className="rg-eye"
                        onClick={() => setShowPass(s => !s)} tabIndex={-1}>
                        {showPass ? "🙈" : "👁️"}
                      </button>
                    )}
                  </div>
                </div>
              ))}

              <button type="submit" className="rg-btn" disabled={loading}>
                {loading
                  ? <><span className="rg-spinner" /> Creating account…</>
                  : <>Create Account →</>
                }
              </button>

              <div className="rg-div">
                <span className="rg-div-line" />
                <small>Already have an account?</small>
                <span className="rg-div-line" />
              </div>

              <Link to="/login" className="rg-link-btn">Sign In Instead</Link>

            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Registration;