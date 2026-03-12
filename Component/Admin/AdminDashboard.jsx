import React, { useState } from "react";
import ExamManager from "./ExamManager";
import SubjectManager from "./SubjectManager";
import TopicManager from "./TopicManager";
import QuestionManager from "./QuestionManager";
import AdminNavbar from "./AdminNavbar";
import TeacherAiGenerator from "./TeacherAiGenerator";

const tabs = [
  {
    key: "exam",
    label: "Exam Manager",
    emoji: "📝",
    icon: "🗒️",
    color: "#6366f1",
    glow: "rgba(99,102,241,0.45)",
    grad: "linear-gradient(135deg,#6366f1,#06b6d4)",
    lightBg: "rgba(99,102,241,0.08)",
    darkBg: "rgba(99,102,241,0.15)",
  },
  {
    key: "subject",
    label: "Subject Manager",
    emoji: "📚",
    icon: "📗",
    color: "#a855f7",
    glow: "rgba(168,85,247,0.45)",
    grad: "linear-gradient(135deg,#7c3aed,#a855f7)",
    lightBg: "rgba(168,85,247,0.08)",
    darkBg: "rgba(168,85,247,0.15)",
  },
  {
    key: "topic",
    label: "Topic Manager",
    emoji: "🗂️",
    icon: "📁",
    color: "#10b981",
    glow: "rgba(16,185,129,0.45)",
    grad: "linear-gradient(135deg,#059669,#06b6d4)",
    lightBg: "rgba(16,185,129,0.08)",
    darkBg: "rgba(16,185,129,0.15)",
  },
  {
    key: "question",
    label: "Question Manager",
    emoji: "❓",
    icon: "🔖",
    color: "#f59e0b",
    glow: "rgba(245,158,11,0.45)",
    grad: "linear-gradient(135deg,#f59e0b,#ef4444)",
    lightBg: "rgba(245,158,11,0.08)",
    darkBg: "rgba(245,158,11,0.15)",
  },
  {
    key: "ai",
    label: "AI Generator",
    emoji: "🤖",
    icon: "🤖",
    color: "#ec4899",
    glow: "rgba(236,72,153,0.55)",
    grad: "linear-gradient(135deg,#7c3aed,#ec4899,#6366f1)",
    lightBg: "rgba(236,72,153,0.08)",
    darkBg: "rgba(236,72,153,0.18)",
    ai: true,
  },
];

function hexToRgb(hex) {
  if (!hex) return "99,102,241";
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `${r},${g},${b}`;
}

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("exam");
  const [collapsed, setCollapsed] = useState(false);
  const [theme, setTheme] = useState("dark");

  const isDark = theme === "dark";
  const active = tabs.find((t) => t.key === activeTab);

  return (
    <div className={`dash-root ${isDark ? "dash-dark" : "dash-light"}`}>

      {/* ── BG layers ── */}
      <div className="dash-bg" />
      {isDark && (
        <>
          <div className="orb orb-a" />
          <div className="orb orb-b" />
          <div className="orb orb-c" />
          <div className="orb orb-d" />
          <div className="grid-overlay" />
          <div className="particles">
            {[...Array(16)].map((_, i) => (
              <span key={i} className="ptcl" style={{ "--i": i }} />
            ))}
          </div>
        </>
      )}
      {!isDark && (
        <>
          <div className="light-mesh" />
          <div className="light-grid" />
        </>
      )}

      {/* ── Navbar ── */}
      <AdminNavbar
        theme={theme}
        toggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
        activeLabel={active?.label}
        activeEmoji={active?.emoji}
        activeGrad={active?.grad}
      />

      {/* ── Main layout ── */}
      <div className="dash-layout">

        {/* ════ SIDEBAR ════ */}
        <aside className={`sidebar ${collapsed ? "sidebar-sm" : ""} ${isDark ? "sidebar-dark" : "sidebar-light"}`}>

          {/* Brand + Toggle row */}
          <div className={`sb-brand ${collapsed ? "sb-brand-mini" : ""}`}>
            <div className="sb-brand-icon">⚡</div>
            {!collapsed && (
              <div className="sb-brand-text">
                <span className="sb-brand-name">Control Panel</span>
                <span className="sb-brand-sub">ADMIN TOOLS</span>
              </div>
            )}
            <button
              className={`toggle-pill ${isDark ? "toggle-pill-dark" : "toggle-pill-light"}`}
              onClick={() => setCollapsed((c) => !c)}
              aria-label="Toggle sidebar"
            >
              <span className="toggle-icon">{collapsed ? "›" : "‹"}</span>
            </button>
          </div>

          <div className={`sb-divider ${isDark ? "sb-divider-dark" : "sb-divider-light"}`} />

          {/* Nav */}
          <nav className="sb-nav">
            {tabs.map((tab, idx) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  className={`sb-item
                    ${isActive ? "sb-item-active" : ""}
                    ${isDark ? "sb-item-dark" : "sb-item-light"}
                    ${tab.ai ? "sb-item-ai" : ""}
                    ${collapsed ? "sb-item-collapsed" : ""}
                  `}
                  style={{
                    "--c": tab.color,
                    "--glow": tab.glow,
                    "--grad": tab.grad,
                    "--bg": isDark ? tab.darkBg : tab.lightBg,
                    "--delay": `${idx * 0.07}s`,
                  }}
                  onClick={() => setActiveTab(tab.key)}
                  title={collapsed ? tab.label : ""}
                >
                  {/* Active left stripe */}
                  {isActive && (
                    <span
                      className="sb-stripe"
                      style={{ background: tab.grad }}
                    />
                  )}

                  {/* Icon bubble */}
                  <span
                    className={`sb-icon-bubble ${isActive ? "sb-icon-active" : ""}`}
                    style={
                      isActive
                        ? { background: isDark ? tab.darkBg : tab.lightBg, boxShadow: `0 0 14px ${tab.glow}` }
                        : {}
                    }
                  >
                    {tab.emoji}
                  </span>

                  {!collapsed && (
                    <>
                      <span className="sb-label">{tab.label}</span>
                      {tab.ai && (
                        <span className="sb-ai-pill">
                          AI ✨
                          <span className="sb-ai-shimmer" />
                        </span>
                      )}
                      {isActive && <span className="sb-chevron">›</span>}
                    </>
                  )}

                  {/* Hover glow */}
                  <span className="sb-hover-glow" />
                </button>
              );
            })}
          </nav>

          {/* Footer */}
          {!collapsed && (
            <div className={`sb-footer ${isDark ? "sb-footer-dark" : "sb-footer-light"}`}>
              <div className="sb-status">
                <span className="sb-dot" />
                <span className="sb-status-text">System Online</span>
              </div>
              <span className={`sb-ver ${isDark ? "sb-ver-dark" : "sb-ver-light"}`}>v2.0</span>
            </div>
          )}
        </aside>

        {/* ════ CONTENT ════ */}
        <main className="dash-main">
          <div
            className={`content-card ${isDark ? "content-card-dark" : "content-card-light"}`}
            key={activeTab + theme}
          >
            {/* Top gradient accent */}
            <div className="content-accent" style={{ background: active?.grad }} />

            {/* Header */}
            <div className="content-hdr">
              <div className="content-hdr-left">
                <div
                  className="content-icon-box"
                  style={{
                    background: isDark ? active?.darkBg : active?.lightBg,
                    boxShadow: `0 0 20px ${active?.glow}`,
                    border: `1.5px solid ${active?.color}30`,
                  }}
                >
                  <span className="content-emoji" key={activeTab + "e"}>
                    {active?.emoji}
                  </span>
                </div>
                <div>
                  <h1
                    className={`content-title ${isDark ? "content-title-dark" : "content-title-light"}`}
                    key={activeTab + "title"}
                  >
                    {active?.label}
                  </h1>
                  <p className="content-sub">
                    Manage your {active?.label?.toLowerCase()} here
                  </p>
                </div>
              </div>

              <div className="content-hdr-right">
                <div className="badge-live-wrap">
                  <span className="live-dot" />
                  <span className={`live-text ${isDark ? "live-text-dark" : ""}`}>Live</span>
                </div>
                <div
                  className="badge-admin"
                  style={{
                    background: isDark ? active?.darkBg : active?.lightBg,
                    color: active?.color,
                    border: `1px solid ${active?.color}40`,
                  }}
                >
                  Admin
                </div>
              </div>
            </div>

            {/* Divider */}
            <div
              className="content-rule"
              style={{
                background: `linear-gradient(90deg,${active?.color}50,transparent)`,
              }}
            />

            {/* Body */}
            <div className={`content-body ${isDark ? "content-body-dark" : "content-body-light"}`} key={activeTab}>
              {activeTab === "exam" && <ExamManager isDark={isDark} />}
              {activeTab === "subject" && <SubjectManager isDark={isDark} />}
              {activeTab === "topic" && <TopicManager isDark={isDark} />}
              {activeTab === "question" && <QuestionManager isDark={isDark} />}
              {activeTab === "ai" && <TeacherAiGenerator isDark={isDark} />}
            </div>
          </div>
        </main>
      </div>

      {/* ══════════════ STYLES ══════════════ */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');

        *, *::before, *::after {
          box-sizing: border-box;
          margin: 0; padding: 0;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        /* ── ROOT ── */
        .dash-root {
          position: relative;
          min-height: 100vh;
          overflow: hidden;
          transition: background .4s;
        }
        .dash-dark  { background: #0d0b1e; color: #f1f5f9; }
        .dash-light { background: #eef0fa; color: #1e1b4b; }

        /* ── BACKGROUNDS ── */
        .dash-bg {
          position: fixed; inset: 0; z-index: 0; pointer-events: none;
        }
        .dash-dark .dash-bg  { background: linear-gradient(135deg,#0d0b1e 0%,#130f2e 50%,#0d0b1e 100%); }
        .dash-light .dash-bg { background: #eef0fa; }

        /* Dark orbs */
        .orb { position:fixed;border-radius:50%;pointer-events:none;z-index:0;filter:blur(110px); }
        .orb-a { width:480px;height:480px;background:rgba(99,102,241,.22);top:-120px;left:-80px;animation:orbF 15s ease-in-out infinite; }
        .orb-b { width:400px;height:400px;background:rgba(168,85,247,.18);top:30%;right:-80px;animation:orbF 19s ease-in-out infinite 3s; }
        .orb-c { width:320px;height:320px;background:rgba(236,72,153,.15);bottom:-60px;left:30%;animation:orbF 12s ease-in-out infinite 1s reverse; }
        .orb-d { width:200px;height:200px;background:rgba(16,185,129,.12);top:60%;left:60%;animation:orbF 9s ease-in-out infinite 2s; }
        @keyframes orbF { 0%,100%{transform:translateY(0) scale(1)} 50%{transform:translateY(-60px) scale(1.08)} }

        .grid-overlay {
          position:fixed;inset:0;z-index:0;pointer-events:none;
          background-image:linear-gradient(rgba(255,255,255,.028) 1px,transparent 1px),
                           linear-gradient(90deg,rgba(255,255,255,.028) 1px,transparent 1px);
          background-size:48px 48px;
        }

        /* Particles */
        .particles { position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden; }
        .ptcl {
          position:absolute;border-radius:50%;
          width:calc(2px + var(--i,0)*.35px);
          height:calc(2px + var(--i,0)*.35px);
          background:rgba(255,255,255,calc(.08 + var(--i,0)*.012));
          left:calc(var(--i,0)*6.1% + 1%);
          bottom:-8px;
          animation:ptUp calc(9s + var(--i,0)*.6s) linear calc(var(--i,0)*.45s) infinite;
        }
        @keyframes ptUp {
          0%{transform:translateY(0);opacity:0}
          10%{opacity:1}
          85%{opacity:.3}
          100%{transform:translateY(-105vh);opacity:0}
        }

        /* Light bg */
        .light-mesh {
          position:fixed;inset:0;z-index:0;pointer-events:none;
          background:
            radial-gradient(ellipse 70% 50% at 15% 20%,rgba(99,102,241,.07) 0%,transparent 60%),
            radial-gradient(ellipse 60% 70% at 85% 80%,rgba(168,85,247,.06) 0%,transparent 60%);
        }
        .light-grid {
          position:fixed;inset:0;z-index:0;pointer-events:none;
          background-image:linear-gradient(rgba(99,102,241,.05) 1px,transparent 1px),
                           linear-gradient(90deg,rgba(99,102,241,.05) 1px,transparent 1px);
          background-size:44px 44px;
        }

        /* ── LAYOUT ── */
        .dash-layout {
          position: relative; z-index: 10;
          display: flex;
          height: calc(100vh - 64px);
          padding: 16px;
          gap: 16px;
          overflow: hidden;
        }

        /* ════ SIDEBAR ════ */
        .sidebar {
          position: relative;
          width: 240px; min-width: 240px; flex-shrink: 0;
          border-radius: 20px;
          display: flex; flex-direction: column;
          padding: 18px 12px 14px;
          gap: 4px;
          transition: width .32s cubic-bezier(.4,0,.2,1), min-width .32s, padding .3s;
          animation: sbEnter .55s cubic-bezier(.4,0,.2,1) both;
          overflow: hidden;
        }
        @keyframes sbEnter { from{opacity:0;transform:translateX(-28px)} to{opacity:1;transform:translateX(0)} }

        .sidebar-sm { width: 68px; min-width: 68px; padding: 18px 8px 14px; }

        .sidebar-dark {
          background: rgba(13,11,30,.85);
          backdrop-filter: blur(28px) saturate(160%);
          border: 1px solid rgba(255,255,255,.07);
          box-shadow: 0 8px 40px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.05);
        }
        .sidebar-light {
          background: rgba(255,255,255,.92);
          backdrop-filter: blur(24px);
          border: 1px solid rgba(99,102,241,.12);
          box-shadow: 0 4px 32px rgba(99,102,241,.08), inset 0 1px 0 rgba(255,255,255,.9);
        }

        /* Toggle pill */
        .toggle-pill {
          margin-left: auto; flex-shrink: 0;
          width: 26px; height: 26px; border-radius: 50%; border: none;
          cursor: pointer; font-size: 14px; font-weight: 800;
          display: flex; align-items: center; justify-content: center;
          transition: transform .2s, box-shadow .2s;
        }
        .toggle-pill-dark  {
          background: #1e1b4b; color: #a78bfa;
          box-shadow: 0 2px 14px rgba(0,0,0,.5), 0 0 0 1.5px rgba(167,139,250,.25);
        }
        .toggle-pill-light {
          background: #fff; color: #6366f1;
          box-shadow: 0 2px 10px rgba(99,102,241,.25), 0 0 0 1.5px rgba(99,102,241,.2);
        }
        .toggle-pill:hover { transform: scale(1.15); }
        .toggle-icon { display: block; line-height: 1; }

        /* Brand */
        .sb-brand {
          display: flex; align-items: center; gap: 10px;
          padding: 6px 6px 12px;
          animation: fadeDown .4s ease;
        }
        .sb-brand-mini { justify-content: center; }
        @keyframes fadeDown { from{opacity:0;transform:translateY(-8px)} to{opacity:1;transform:translateY(0)} }

        .sb-brand-icon {
          font-size: 22px; flex-shrink: 0;
          animation: spinIn .7s cubic-bezier(.34,1.56,.64,1);
        }
        @keyframes spinIn { from{transform:rotate(-180deg) scale(0)} to{transform:rotate(0) scale(1)} }

        .sb-brand-name {
          display: block; font-size: 13.5px; font-weight: 800; letter-spacing: -.01em;
          background: linear-gradient(90deg,#818cf8,#c084fc);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }
        .sb-brand-sub {
          display: block; font-size: 9px; font-weight: 700; letter-spacing: .12em;
          color: #6b7280; text-transform: uppercase; margin-top: 1px;
        }
        .sidebar-light .sb-brand-sub { color: #9ca3af; }

        /* Divider */
        .sb-divider { height: 1px; margin: 2px 0 8px; }
        .sb-divider-dark  { background: linear-gradient(90deg,transparent,rgba(255,255,255,.1),transparent); }
        .sb-divider-light { background: linear-gradient(90deg,transparent,rgba(99,102,241,.18),transparent); }

        /* Nav */
        .sb-nav { display: flex; flex-direction: column; gap: 3px; flex: 1; }

        .sb-item {
          position: relative; overflow: hidden;
          display: flex; align-items: center; gap: 10px;
          padding: 9px 10px; border-radius: 13px; border: none;
          cursor: pointer; text-align: left;
          font-size: 13.5px; font-weight: 500;
          transition: all .22s cubic-bezier(.4,0,.2,1);
          animation: navIn .45s ease both;
          animation-delay: var(--delay, 0s);
          background: transparent;
        }
        @keyframes navIn { from{opacity:0;transform:translateX(-16px)} to{opacity:1;transform:translateX(0)} }

        .sb-item-collapsed { justify-content: center; padding: 10px; }

        /* Light inactive */
        .sb-item-light { color: #6b7280; }
        .sb-item-light:hover {
          background: rgba(99,102,241,.06); color: #1f2937;
          transform: translateX(4px);
        }
        .sb-item-light.sb-item-active {
          background: var(--bg);
          color: var(--c);
          transform: translateX(5px);
          box-shadow: 0 2px 14px var(--glow);
          border: 1px solid color-mix(in srgb, var(--c) 20%, transparent);
        }

        /* Dark inactive */
        .sb-item-dark { color: rgba(255,255,255,.45); }
        .sb-item-dark:hover {
          background: rgba(255,255,255,.06); color: rgba(255,255,255,.85);
          transform: translateX(4px);
        }
        .sb-item-dark.sb-item-active {
          background: var(--bg);
          color: #fff;
          transform: translateX(5px);
          box-shadow: 0 3px 18px var(--glow);
          border: 1px solid color-mix(in srgb, var(--c) 30%, transparent);
        }

        /* Stripe */
        .sb-stripe {
          position: absolute; left: 0; top: 20%; bottom: 20%;
          width: 3px; border-radius: 0 4px 4px 0;
          animation: stripeIn .25s ease;
          box-shadow: 0 0 10px var(--c);
        }
        @keyframes stripeIn { from{top:50%;bottom:50%} to{top:20%;bottom:20%} }

        /* Icon bubble */
        .sb-icon-bubble {
          font-size: 17px; min-width: 30px; height: 30px;
          display: flex; align-items: center; justify-content: center;
          border-radius: 9px; flex-shrink: 0;
          transition: all .25s;
        }
        .sb-item:hover .sb-icon-bubble { transform: scale(1.12); }
        .sb-icon-active { transform: scale(1.15) rotate(-5deg) !important; }

        .sb-label { flex: 1; white-space: nowrap; letter-spacing: -.01em; }

        .sb-chevron {
          font-size: 17px; font-weight: 800; opacity: .7;
          animation: chevIn .25s ease;
        }
        @keyframes chevIn { from{opacity:0;transform:translateX(-5px)} to{opacity:.7;transform:translateX(0)} }

        /* AI pill */
        .sb-ai-pill {
          position: relative; overflow: hidden;
          font-size: 9px; font-weight: 800; letter-spacing: .04em;
          padding: 3px 8px; border-radius: 20px;
          background: linear-gradient(135deg,#7c3aed,#ec4899);
          color: #fff;
          animation: aiPop 2s ease-in-out infinite;
        }
        @keyframes aiPop { 0%,100%{box-shadow:0 0 8px rgba(236,72,153,.4)} 50%{box-shadow:0 0 18px rgba(236,72,153,.8)} }
        .sb-ai-shimmer {
          position: absolute; inset: 0;
          background: linear-gradient(120deg,transparent,rgba(255,255,255,.4),transparent);
          animation: shimmer 2.5s linear infinite;
        }
        @keyframes shimmer { from{transform:translateX(-100%)} to{transform:translateX(200%)} }

        /* AI active glow */
        .sb-item-ai.sb-item-active { animation: aiGlow 2.5s ease-in-out infinite; }
        @keyframes aiGlow {
          0%,100%{box-shadow:0 3px 18px rgba(124,58,237,.4)}
          50%{box-shadow:0 3px 28px rgba(236,72,153,.65)}
        }

        /* Hover glow */
        .sb-hover-glow {
          position: absolute; inset: 0; border-radius: 13px; pointer-events: none;
          background: radial-gradient(circle at 30% 50%,var(--c,rgba(99,102,241,.1)) 0%,transparent 70%);
          opacity: 0; transition: opacity .3s;
        }
        .sb-item:hover .sb-hover-glow { opacity: .07; }
        .sb-item-active .sb-hover-glow { opacity: .12; animation: glowPulse 2s infinite; }
        @keyframes glowPulse { 0%,100%{opacity:.07} 50%{opacity:.16} }

        /* Footer */
        .sb-footer {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 6px 2px;
          margin-top: auto;
          animation: fadeUp .5s ease .6s both;
        }
        @keyframes fadeUp { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
        .sb-footer-dark  { border-top: 1px solid rgba(255,255,255,.06); }
        .sb-footer-light { border-top: 1px solid rgba(99,102,241,.1); }

        .sb-status { display: flex; align-items: center; gap: 6px; }
        .sb-dot {
          width: 7px; height: 7px; border-radius: 50%; background: #10b981;
          animation: dotPulse 2s ease-in-out infinite;
        }
        @keyframes dotPulse { 0%,100%{box-shadow:0 0 4px #10b981,0 0 0 0 rgba(16,185,129,.4)} 50%{box-shadow:0 0 10px #10b981,0 0 0 4px rgba(16,185,129,.0)} }
        .sb-status-text { font-size: 10.5px; color: #9ca3af; font-weight: 500; }

        .sb-ver { font-size: 9px; font-weight: 800; padding: 2px 8px; border-radius: 20px; letter-spacing: .06em; }
        .sb-ver-dark  { background: rgba(167,139,250,.12); color: #a78bfa; }
        .sb-ver-light { background: rgba(99,102,241,.1); color: #6366f1; }

        /* ════ MAIN ════ */
        .dash-main {
          flex: 1; min-width: 0;
          display: flex; flex-direction: column;
          animation: mainEnter .55s cubic-bezier(.4,0,.2,1) .08s both;
          overflow: hidden;
        }
        @keyframes mainEnter { from{opacity:0;transform:translateY(18px) scale(.99)} to{opacity:1;transform:translateY(0) scale(1)} }

        .content-card {
          flex: 1; border-radius: 20px;
          display: flex; flex-direction: column;
          overflow: hidden;
          animation: cardIn .4s ease both;
        }
        @keyframes cardIn { from{opacity:0;transform:scale(.98)} to{opacity:1;transform:scale(1)} }

        .content-card-dark {
          background: rgba(15,12,35,.82);
          backdrop-filter: blur(28px) saturate(150%);
          border: 1px solid rgba(255,255,255,.08);
          box-shadow: 0 8px 48px rgba(0,0,0,.55), inset 0 1px 0 rgba(255,255,255,.06);
        }
        .content-card-light {
          background: rgba(255,255,255,.96);
          border: 1px solid rgba(99,102,241,.1);
          box-shadow: 0 4px 32px rgba(99,102,241,.08);
        }

        /* Accent bar */
        .content-accent {
          height: 3px; width: 100%;
          transition: background .4s;
          animation: accentSlide .5s ease;
        }
        @keyframes accentSlide { from{transform:scaleX(0);transform-origin:left} to{transform:scaleX(1)} }

        /* Header */
        .content-hdr {
          display: flex; align-items: center; justify-content: space-between;
          padding: 18px 24px 14px; flex-wrap: wrap; gap: 12px;
        }
        .content-hdr-left { display: flex; align-items: center; gap: 14px; }

        .content-icon-box {
          width: 50px; height: 50px; border-radius: 15px; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
          transition: all .4s;
          animation: iconPop .4s cubic-bezier(.34,1.56,.64,1);
        }
        @keyframes iconPop { from{transform:scale(0) rotate(-20deg)} to{transform:scale(1) rotate(0)} }
        .content-emoji { font-size: 24px; display: block; }

        .content-title {
          font-size: 20px; font-weight: 800; letter-spacing: -.02em;
          animation: titleSlide .35s ease;
        }
        @keyframes titleSlide { from{opacity:0;transform:translateX(-10px)} to{opacity:1;transform:translateX(0)} }
        .content-title-dark  { color: #f8fafc; }
        .content-title-light { color: #111827; }
        .content-sub { font-size: 12px; color: #9ca3af; margin-top: 3px; }

        /* Header right badges */
        .content-hdr-right { display: flex; align-items: center; gap: 8px; }

        .badge-live-wrap {
          display: flex; align-items: center; gap: 6px;
          padding: 5px 12px; border-radius: 20px;
          background: rgba(16,185,129,.1); border: 1px solid rgba(16,185,129,.25);
          animation: livePulse 2.5s ease-in-out infinite;
          cursor: default;
          transition: all .25s;
        }
        .badge-live-wrap:hover {
          background: rgba(16,185,129,.18);
          box-shadow: 0 0 18px rgba(16,185,129,.3);
          transform: scale(1.05);
        }
        @keyframes livePulse { 0%,100%{box-shadow:0 0 0 0 rgba(16,185,129,.3)} 50%{box-shadow:0 0 12px rgba(16,185,129,.4)} }

        .live-dot {
          width: 7px; height: 7px; border-radius: 50%; background: #10b981;
          animation: liveDot 1.5s ease-in-out infinite;
          flex-shrink: 0;
        }
        @keyframes liveDot {
          0%,100%{box-shadow:0 0 0 0 rgba(16,185,129,.5);transform:scale(1)}
          50%{box-shadow:0 0 0 5px rgba(16,185,129,.0);transform:scale(1.15)}
        }
        .live-text { font-size: 11.5px; font-weight: 700; color: #059669; letter-spacing: .04em; }
        .live-text-dark { color: #34d399; }

        .badge-admin {
          padding: 5px 14px; border-radius: 20px;
          font-size: 11.5px; font-weight: 700; letter-spacing: .04em;
          transition: all .25s; cursor: default;
        }
        .badge-admin:hover { transform: scale(1.05); filter: brightness(1.1); }

        /* Rule */
        .content-rule { height: 1px; margin: 0 24px; transition: background .4s; }

        /* Body */
        .content-body {
          flex: 1; padding: 22px 24px;
          overflow-y: auto; overflow-x: hidden;
          animation: bodyIn .38s ease;
        }
        @keyframes bodyIn { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
        .content-body-dark  { color: rgba(255,255,255,.9); }
        .content-body-light { color: #1f2937; }

        /* Scrollbar */
        .content-body::-webkit-scrollbar { width: 5px; }
        .content-body-dark::-webkit-scrollbar-track   { background: rgba(255,255,255,.04); }
        .content-body-dark::-webkit-scrollbar-thumb   { background: rgba(255,255,255,.15); border-radius: 4px; }
        .content-body-light::-webkit-scrollbar-track  { background: rgba(99,102,241,.05); }
        .content-body-light::-webkit-scrollbar-thumb  { background: rgba(99,102,241,.2); border-radius: 4px; }

        /* ════ RESPONSIVE ════ */
        @media(max-width:960px){
          .sidebar { width: 68px; min-width: 68px; padding: 18px 8px 14px; }
          .sb-brand-text, .sb-label, .sb-chevron, .sb-ai-pill, .sb-footer { display: none !important; }
          .sb-brand { justify-content: center; padding-bottom: 10px; }
          .toggle-pill { display: none; }
          .sb-item-collapsed { justify-content: center; }
        }
        @media(max-width:640px){
          .dash-layout { flex-direction: column; padding: 10px; gap: 10px; height: auto; min-height: calc(100vh - 60px); }
          .sidebar {
            width: 100% !important; min-width: unset !important;
            flex-direction: row; border-radius: 14px;
            padding: 10px 12px !important; height: auto; overflow-x: auto;
          }
          .sb-nav { flex-direction: row; gap: 4px; }
          .sb-item { padding: 8px 12px; border-radius: 10px; }
          .sb-label { display: block !important; font-size: 11.5px; }
          .sb-ai-pill, .sb-chevron, .sb-footer, .sb-brand-text, .sb-divider, .toggle-pill { display: none !important; }
          .sb-brand { padding: 0 8px 0 0; align-items: center; flex-shrink: 0; }
          .sb-brand-icon { font-size: 18px; }
          .dash-main { flex: 1; }
          .content-hdr { padding: 14px 16px 12px; }
          .content-body { padding: 14px 16px; }
          .content-icon-box { width: 40px; height: 40px; }
          .content-title { font-size: 17px; }
        }
      `}</style>
    </div>
  );
};

export default AdminDashboard;