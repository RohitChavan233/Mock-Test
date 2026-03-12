import { NavLink } from "react-router-dom";
import {
  BookOpen, BarChart3, History, Users,
  ClipboardList, Trophy, Star
} from "lucide-react";
import { useTranslation } from "react-i18next";

const NAV = [
  { to: "/home",              icon: BookOpen,      tKey: "sidebar.allExams",    cls: "si-blue"   },
  { to: "/real-exams",        icon: Star,          tKey: "sidebar.realExams",   cls: "si-indigo" },
  { to: "/progress",          icon: BarChart3,     tKey: "sidebar.progress",    cls: "si-green"  },
  { to: "/history",           icon: History,       tKey: "sidebar.history",     cls: "si-amber"  },
  { to: "/real-exam-ranking", icon: Trophy,        tKey: "sidebar.Ranking",     cls: "si-yellow" },
  { to: "/group-exams",       icon: Users,         tKey: "sidebar.groupExams",  cls: "si-purple" },
  { to: "/assignments",       icon: ClipboardList, tKey: "sidebar.assignments", cls: "si-teal"   },
];

const UserSidebar = () => {
  const { t } = useTranslation();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');

        /* ── Sidebar shell ── */
        .sb-root {
          font-family: 'Plus Jakarta Sans', sans-serif;
          width: 238px; min-width: 238px; flex-shrink: 0;
          display: none; flex-direction: column;
          height: calc(100vh - 64px);
          position: sticky; top: 64px;
          padding: 20px 12px 20px;
          overflow-y: auto;
          background: #ffffff;
          border-right: 1px solid rgba(99,102,241,0.09);
          box-shadow: 2px 0 16px rgba(99,102,241,0.04);
          transition: background .3s, border-color .3s;
        }
        @media(min-width: 768px) { .sb-root { display: flex; } }
        html.dark .sb-root {
          background: #0c0a1f;
          border-right-color: rgba(255,255,255,0.07);
          box-shadow: 2px 0 24px rgba(0,0,0,0.4);
        }

        /* ── Section label ── */
        .sb-label {
          font-size: 9.5px; font-weight: 800; letter-spacing: .15em;
          text-transform: uppercase; color: #9ca3af;
          padding: 0 8px; margin-bottom: 12px;
        }
        html.dark .sb-label { color: rgba(255,255,255,0.28); }

        /* ── Nav links ── */
        .sb-nav { display: flex; flex-direction: column; gap: 3px; }

        .sb-link {
          display: flex; align-items: center; gap: 10px;
          padding: 9px 10px; border-radius: 12px;
          font-size: 13px; font-weight: 600; text-decoration: none;
          transition: all .2s cubic-bezier(.4,0,.2,1);
          border: 1.5px solid transparent; white-space: nowrap;
        }

        /* Idle */
        .sb-link-idle { color: #4b5563; }
        .sb-link-idle:hover {
          background: rgba(99,102,241,0.07);
          color: #4338ca;
          transform: translateX(4px);
        }
        html.dark .sb-link-idle { color: rgba(255,255,255,0.52); }
        html.dark .sb-link-idle:hover {
          background: rgba(255,255,255,0.07);
          color: #a5b4fc;
        }

        /* Active */
        .sb-link-active {
          background: linear-gradient(135deg, rgba(99,102,241,0.13), rgba(52,211,153,0.07));
          color: #4338ca;
          border-color: rgba(99,102,241,0.22);
          box-shadow: 0 2px 14px rgba(99,102,241,0.12);
          transform: translateX(4px);
        }
        html.dark .sb-link-active {
          background: linear-gradient(135deg, rgba(99,102,241,0.22), rgba(52,211,153,0.10));
          color: #a5b4fc;
          border-color: rgba(99,102,241,0.38);
          box-shadow: 0 2px 14px rgba(99,102,241,0.22);
        }

        /* Icon badges */
        .sb-ico {
          width: 28px; height: 28px; border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0; transition: transform .2s;
        }
        .sb-link:hover .sb-ico, .sb-link-active .sb-ico { transform: scale(1.12); }

        /* Light */
        .si-blue   { background: rgba(59,130,246,0.10);  color: #2563eb; }
        .si-indigo { background: rgba(99,102,241,0.10);  color: #6366f1; }
        .si-green  { background: rgba(16,185,129,0.10);  color: #059669; }
        .si-amber  { background: rgba(245,158,11,0.10);  color: #d97706; }
        .si-yellow { background: rgba(234,179,8,0.12);   color: #ca8a04; }
        .si-purple { background: rgba(168,85,247,0.10);  color: #7c3aed; }
        .si-teal   { background: rgba(20,184,166,0.10);  color: #0d9488; }
        /* Dark */
        html.dark .si-blue   { background: rgba(59,130,246,0.18);  color: #60a5fa; }
        html.dark .si-indigo { background: rgba(99,102,241,0.20);  color: #818cf8; }
        html.dark .si-green  { background: rgba(16,185,129,0.18);  color: #34d399; }
        html.dark .si-amber  { background: rgba(245,158,11,0.18);  color: #fbbf24; }
        html.dark .si-yellow { background: rgba(234,179,8,0.18);   color: #fde047; }
        html.dark .si-purple { background: rgba(168,85,247,0.18);  color: #c084fc; }
        html.dark .si-teal   { background: rgba(20,184,166,0.18);  color: #2dd4bf; }

        /* ── Divider ── */
        .sb-divider {
          height: 1px; margin: 16px 0;
          background: linear-gradient(90deg, transparent, rgba(99,102,241,0.16), transparent);
        }
        html.dark .sb-divider {
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.09), transparent);
        }

        /* ══════════════════════════════════════════════
           PROGRESS CARD
        ══════════════════════════════════════════════ */
        .sb-prog {
          margin-top: auto;
          padding: 16px;
          border-radius: 18px;
          background: linear-gradient(135deg, rgba(99,102,241,0.07), rgba(52,211,153,0.04));
          border: 1.5px solid rgba(99,102,241,0.12);
        }
        html.dark .sb-prog {
          background: rgba(255,255,255,0.04);
          border-color: rgba(255,255,255,0.09);
        }

        .sb-prog-hdr {
          display: flex; align-items: center; justify-content: space-between;
          margin-bottom: 12px;
        }
        .sb-prog-title {
          font-size: 12px; font-weight: 700; color: #374151;
        }
        html.dark .sb-prog-title { color: #f1f5f9; }

        .sb-prog-pct {
          font-size: 15px; font-weight: 900; letter-spacing: -.02em;
          background: linear-gradient(135deg, #6366f1, #34d399);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }

        /* ── Track ── */
        .sb-track {
          position: relative; width: 100%; height: 12px;
          border-radius: 12px; overflow: hidden;
          background: rgba(99,102,241,0.10);
        }
        html.dark .sb-track { background: rgba(255,255,255,0.09); }

        /* Animated gradient fill */
        .sb-fill {
          height: 100%; border-radius: 12px;
          width: 40%;
          position: relative;
          background: linear-gradient(90deg, #6366f1, #8b5cf6, #34d399, #6366f1);
          background-size: 250% 100%;
          animation: sbGrow 1.4s cubic-bezier(.4,0,.2,1) both,
                     sbShimmer 3s linear 1.4s infinite;
        }
        @keyframes sbGrow {
          from { width: 0%; }
          to   { width: 40%; }
        }
        @keyframes sbShimmer {
          0%   { background-position: 0% center; }
          100% { background-position: 250% center; }
        }

        /* Glowing pulse at leading edge */
        .sb-fill::after {
          content: '';
          position: absolute; right: -2px; top: 50%;
          transform: translateY(-50%);
          width: 12px; height: 12px; border-radius: 50%;
          background: #34d399;
          box-shadow: 0 0 8px 2px rgba(52,211,153,0.8);
          animation: sbPulse 1.5s ease-in-out 1.4s infinite;
        }
        @keyframes sbPulse {
          0%, 100% { box-shadow: 0 0 8px 2px rgba(52,211,153,0.8); }
          50%       { box-shadow: 0 0 14px 4px rgba(52,211,153,1.0); }
        }

        /* Segment tick marks overlaid on the track */
        .sb-ticks {
          position: absolute; inset: 0;
          display: flex; align-items: center; pointer-events: none;
        }
        .sb-tick {
          position: absolute; top: 15%; bottom: 15%;
          width: 1.5px; background: rgba(255,255,255,0.35); border-radius: 1px;
        }

        /* Milestone labels below bar */
        .sb-miles {
          display: flex; justify-content: space-between;
          margin-top: 6px;
        }
        .sb-mile {
          font-size: 9px; font-weight: 700; color: #9ca3af;
        }
        html.dark .sb-mile { color: rgba(255,255,255,0.25); }

        /* Sub-text & badges */
        .sb-prog-sub {
          font-size: 11px; font-weight: 500; color: #6b7280; margin-top: 9px;
        }
        html.dark .sb-prog-sub { color: rgba(255,255,255,0.38); }

        .sb-badges { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 9px; }
        .sb-badge {
          font-size: 10px; font-weight: 700; padding: 3px 9px; border-radius: 20px;
          background: rgba(99,102,241,0.10); color: #6366f1;
          border: 1px solid rgba(99,102,241,0.22);
        }
        html.dark .sb-badge { background: rgba(99,102,241,0.20); color: #a5b4fc; border-color: rgba(99,102,241,0.32); }
        .sb-badge-g {
          background: rgba(16,185,129,0.10); color: #059669; border-color: rgba(16,185,129,0.22);
        }
        html.dark .sb-badge-g { background: rgba(16,185,129,0.20); color: #34d399; border-color: rgba(16,185,129,0.32); }
      `}</style>

      <aside className="sb-root">
        <p className="sb-label">{t("sidebar.dashboard", "Dashboard")}</p>

        <nav className="sb-nav">
          {NAV.map(({ to, icon: Icon, tKey, cls }) => (
            <NavLink key={to} to={to}
              className={({ isActive }) =>
                `sb-link ${isActive ? "sb-link-active" : "sb-link-idle"}`
              }
            >
              <span className={`sb-ico ${cls}`}><Icon size={14} /></span>
              {t(tKey, tKey.split(".").pop())}
            </NavLink>
          ))}
        </nav>

        <div className="sb-divider" />

        {/* ══ PROGRESS CARD ══ */}
        <div className="sb-prog">
          <div className="sb-prog-hdr">
            <h4 className="sb-prog-title">
              {t("sidebar.overallProgress", "Overall Progress")}
            </h4>
            <span className="sb-prog-pct">40%</span>
          </div>

          {/* Animated bar with ticks */}
          <div className="sb-track">
            <div className="sb-fill" />
            <div className="sb-ticks">
              {/* 25%, 50%, 75% tick marks */}
              {[25, 50, 75].map(p => (
                <div key={p} className="sb-tick" style={{ left: `${p}%` }} />
              ))}
            </div>
          </div>

          {/* Milestone labels */}
          <div className="sb-miles">
            {["0%", "25%", "50%", "75%", "100%"].map(m => (
              <span key={m} className="sb-mile">{m}</span>
            ))}
          </div>

          <p className="sb-prog-sub">
            {t("sidebar.syllabusCompleted", { percent: 40 })}
          </p>

          <div className="sb-badges">
            <span className="sb-badge">🎯 40%</span>
            <span className="sb-badge-g sb-badge">📈 +5% this week</span>
          </div>
        </div>
      </aside>
    </>
  );
};

export default UserSidebar;
