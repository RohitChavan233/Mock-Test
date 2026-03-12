import { useNavigate } from "react-router-dom";
import { useState } from "react";

const AdminNavbar = ({ theme, toggleTheme }) => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const name = localStorage.getItem("name") || "Admin";
  const firstLetter = name.charAt(0).toUpperCase();
  const isDark = theme === "dark";

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("name");
    localStorage.removeItem("role");
    setOpen(false);
    navigate("/login");
  };

  return (
    <>
      <nav className={`nav ${isDark ? "nav-dark" : "nav-light"}`}>
        {/* Left */}
        <div className="nav-left" onClick={() => navigate("/admin")}>
          <div className="nav-logo">🎓</div>
          <div className="nav-brand">
            <span className="nav-brand-main">ExamPrep</span>
            <span className="nav-brand-sub">Admin Portal</span>
          </div>
        </div>

        {/* Center tagline */}
        <div className="nav-center">
          <span className="nav-tagline">✨ Manage · Create · Inspire</span>
        </div>

        {/* Right */}
        <div className="nav-right">
          {/* Theme toggle */}
          <button className={`theme-btn ${isDark ? "theme-btn-dark" : "theme-btn-light"}`} onClick={toggleTheme} title="Toggle theme">
            <span className="theme-icon">{isDark ? "☀️" : "🌙"}</span>
          </button>

          {/* Welcome */}
          <span className={`nav-welcome ${isDark ? "nav-welcome-dark" : "nav-welcome-light"}`}>
            Welcome, <strong>{name}</strong>
          </span>

          {/* Avatar + dropdown */}
          <div className="avatar-wrap">
            <button className="avatar-btn" onClick={() => setOpen((o) => !o)}>
              <span className="avatar-letter">{firstLetter}</span>
              <span className="avatar-ring" />
            </button>

            {open && (
              <>
                <div className="dropdown-backdrop" onClick={() => setOpen(false)} />
                <div className={`dropdown ${isDark ? "dropdown-dark" : "dropdown-light"}`}>
                  {/* Profile head */}
                  <div className="dd-head">
                    <div className="dd-avatar">{firstLetter}</div>
                    <div>
                      <div className={`dd-name ${isDark ? "dd-name-dark" : ""}`}>{name}</div>
                      <div className="dd-role">Administrator</div>
                    </div>
                  </div>
                  <div className={`dd-divider ${isDark ? "dd-div-dark" : "dd-div-light"}`} />

                  <button
                    className={`dd-item ${isDark ? "dd-item-dark" : "dd-item-light"}`}
                    onClick={() => { navigate("/admin"); setOpen(false); }}
                  >
                    <span className="dd-item-icon">🏠</span>
                    Dashboard
                  </button>

                  <button
                    className={`dd-item dd-item-danger ${isDark ? "dd-item-danger-dark" : "dd-item-danger-light"}`}
                    onClick={logout}
                  >
                    <span className="dd-item-icon">🚪</span>
                    Logout
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </nav>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');

        .nav {
          position: sticky; top: 0; z-index: 200;
          display: flex; align-items: center; justify-content: space-between;
          height: 64px; padding: 0 20px; gap: 12px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          transition: background .3s, border .3s;
          animation: navIn .4s ease;
        }
        @keyframes navIn { from{opacity:0;transform:translateY(-8px)} to{opacity:1;transform:translateY(0)} }

        .nav-dark {
          background: rgba(13,11,30,.9);
          backdrop-filter: blur(20px) saturate(160%);
          border-bottom: 1px solid rgba(255,255,255,.07);
          box-shadow: 0 2px 24px rgba(0,0,0,.4);
        }
        .nav-light {
          background: rgba(255,255,255,.94);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(99,102,241,.12);
          box-shadow: 0 2px 20px rgba(99,102,241,.07);
        }

        /* Left */
        .nav-left {
          display: flex; align-items: center; gap: 10px;
          cursor: pointer;
          animation: slideRight .5s ease;
        }
        @keyframes slideRight { from{opacity:0;transform:translateX(-14px)} to{opacity:1;transform:translateX(0)} }

        .nav-logo {
          font-size: 26px;
          animation: spinIn .8s cubic-bezier(.34,1.56,.64,1);
          filter: drop-shadow(0 0 8px rgba(99,102,241,.4));
        }
        @keyframes spinIn { from{transform:rotate(-180deg) scale(0)} to{transform:rotate(0) scale(1)} }

        .nav-brand { display: flex; flex-direction: column; line-height: 1.15; }
        .nav-brand-main {
          font-size: 16px; font-weight: 900; letter-spacing: -.03em;
          background: linear-gradient(135deg,#818cf8,#c084fc,#f472b6);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }
        .nav-brand-sub { font-size: 9px; font-weight: 700; letter-spacing: .12em; color: #9ca3af; text-transform: uppercase; }

        /* Center */
        .nav-center { flex: 1; text-align: center; }
        .nav-tagline { font-size: 12px; font-weight: 500; color: #9ca3af; letter-spacing: .05em; }

        /* Right */
        .nav-right { display: flex; align-items: center; gap: 12px; }

        /* Theme btn */
        .theme-btn {
          width: 36px; height: 36px; border-radius: 50%; border: none; cursor: pointer;
          display: flex; align-items: center; justify-content: center; font-size: 16px;
          transition: all .25s;
        }
        .theme-btn-dark  { background: rgba(255,255,255,.08); }
        .theme-btn-light { background: rgba(99,102,241,.08); }
        .theme-btn:hover { transform: scale(1.15) rotate(20deg); box-shadow: 0 0 16px rgba(168,85,247,.35); }
        .theme-icon { display: block; transition: transform .3s; }

        /* Welcome */
        .nav-welcome { font-size: 13px; white-space: nowrap; }
        .nav-welcome-dark  { color: rgba(255,255,255,.55); }
        .nav-welcome-light { color: #6b7280; }
        .nav-welcome strong { font-weight: 700; }
        .nav-welcome-dark strong  { color: #e2e8f0; }
        .nav-welcome-light strong { color: #1f2937; }

        /* Avatar */
        .avatar-wrap { position: relative; }
        .avatar-btn {
          position: relative;
          width: 38px; height: 38px; border-radius: 50%;
          background: linear-gradient(135deg,#6366f1,#ec4899);
          border: none; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          transition: transform .2s, box-shadow .2s;
        }
        .avatar-btn:hover {
          transform: scale(1.1);
          box-shadow: 0 0 20px rgba(99,102,241,.5);
        }
        .avatar-letter { color: #fff; font-size: 15px; font-weight: 800; }
        .avatar-ring {
          position: absolute; inset: -3px; border-radius: 50%;
          border: 2px solid transparent;
          background: linear-gradient(135deg,#6366f1,#ec4899) border-box;
          -webkit-mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: destination-out; mask-composite: exclude;
          animation: ringPulse 2.5s ease-in-out infinite;
        }
        @keyframes ringPulse { 0%,100%{opacity:.4} 50%{opacity:1} }

        /* Dropdown backdrop */
        .dropdown-backdrop {
          position: fixed; inset: 0; z-index: 150;
        }

        /* Dropdown */
        .dropdown {
          position: absolute; top: 48px; right: 0;
          width: 210px; border-radius: 18px; overflow: hidden;
          z-index: 200;
          animation: dropIn .22s cubic-bezier(.34,1.56,.64,1);
        }
        @keyframes dropIn { from{opacity:0;transform:scale(.88) translateY(-10px)} to{opacity:1;transform:scale(1) translateY(0)} }

        .dropdown-dark {
          background: rgba(20,16,50,.95);
          backdrop-filter: blur(24px);
          border: 1px solid rgba(255,255,255,.1);
          box-shadow: 0 12px 40px rgba(0,0,0,.6);
        }
        .dropdown-light {
          background: #fff;
          border: 1px solid rgba(99,102,241,.15);
          box-shadow: 0 12px 40px rgba(99,102,241,.15);
        }

        .dd-head {
          display: flex; align-items: center; gap: 10px;
          padding: 14px 16px;
          background: linear-gradient(135deg,rgba(99,102,241,.1),rgba(168,85,247,.07));
        }
        .dd-avatar {
          width: 36px; height: 36px; border-radius: 50%; flex-shrink: 0;
          background: linear-gradient(135deg,#6366f1,#ec4899);
          color: #fff; font-size: 14px; font-weight: 800;
          display: flex; align-items: center; justify-content: center;
        }
        .dd-name { font-size: 13.5px; font-weight: 700; }
        .dd-name-dark { color: #f9fafb; }
        .dd-role { font-size: 11px; color: #9ca3af; margin-top: 1px; }

        .dd-divider { height: 1px; }
        .dd-div-dark  { background: rgba(255,255,255,.06); }
        .dd-div-light { background: rgba(99,102,241,.08); }

        .dd-item {
          display: flex; align-items: center; gap: 10px;
          width: 100%; padding: 11px 16px;
          font-size: 13px; font-weight: 500; border: none; cursor: pointer;
          text-align: left; transition: all .18s;
          background: transparent;
        }
        .dd-item-dark  { color: #d1d5db; }
        .dd-item-light { color: #374151; }
        .dd-item-dark:hover  { background: rgba(255,255,255,.07); padding-left: 20px; }
        .dd-item-light:hover { background: rgba(99,102,241,.06); padding-left: 20px; }

        .dd-item-danger { font-weight: 600; }
        .dd-item-danger-dark  { color: #f87171; }
        .dd-item-danger-dark:hover  { background: rgba(239,68,68,.1); }
        .dd-item-danger-light { color: #ef4444; }
        .dd-item-danger-light:hover { background: rgba(239,68,68,.06); }

        .dd-item-icon { font-size: 15px; }

        @media(max-width:640px){
          .nav-center, .nav-welcome { display: none; }
          .nav { padding: 0 14px; height: 58px; }
        }
      `}</style>
    </>
  );
};

export default AdminNavbar;
