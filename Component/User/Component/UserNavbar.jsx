import { useNavigate } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import api from "../../Api/axios";
import { useTranslation } from "react-i18next";

const UserNavbar = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const menuRef = useRef(null);

  const [open,    setOpen]    = useState(false);
  const [dark,    setDark]    = useState(() => localStorage.getItem("theme") === "dark");
  const [query,   setQuery]   = useState("");
  const [results, setResults] = useState([]);

  const name = localStorage.getItem("name") || "User";
  const initials = name.charAt(0).toUpperCase();

  /* ── Apply saved theme on first mount ── */
  useEffect(() => {
    const saved = localStorage.getItem("theme") === "dark";
    document.documentElement.classList.toggle("dark", saved);
    setDark(saved);
  }, []);

  /* ── Toggle theme — NO page reload ── */
  const toggleDark = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
  };

  /* ── Debounced search ── */
  useEffect(() => {
    if (!query.trim()) { setResults([]); return; }
    const t = setTimeout(() => {
      api.get(`/api/user/exams/search?query=${encodeURIComponent(query)}`)
        .then(r => setResults(r.data))
        .catch(() => setResults([]));
    }, 400);
    return () => clearTimeout(t);
  }, [query]);

  /* ── Close menu on outside click ── */
  useEffect(() => {
    const fn = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, []);

  const logout = () => { localStorage.clear(); navigate("/"); };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');

        /* ── Navbar shell ── */
        .nb-nav {
          font-family: 'Plus Jakarta Sans', sans-serif;
          position: sticky; top: 0; z-index: 300;
          height: 64px;
          display: flex; align-items: center; gap: 14px;
          padding: 0 28px;
          background: rgba(255,255,255,0.96);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(99,102,241,0.10);
          box-shadow: 0 2px 18px rgba(99,102,241,0.06);
          transition: background .3s, border-color .3s;
        }
        html.dark .nb-nav {
          background: rgba(9,7,22,0.96);
          border-bottom-color: rgba(255,255,255,0.07);
          box-shadow: 0 2px 28px rgba(0,0,0,0.55);
        }

        /* Logo */
        .nb-logo {
          font-size: 19px; font-weight: 900; letter-spacing: -.03em;
          cursor: pointer; user-select: none; white-space: nowrap; flex-shrink: 0;
          background: linear-gradient(135deg, #6366f1, #34d399);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
          filter: drop-shadow(0 0 8px rgba(99,102,241,.2));
          transition: filter .2s;
        }
        .nb-logo:hover { filter: drop-shadow(0 0 16px rgba(99,102,241,.5)); }

        /* Search box */
        .nb-search-wrap {
          position: relative;
          flex: 1; max-width: 300px;
        }
        .nb-search-ico {
          position: absolute; left: 11px; top: 50%; transform: translateY(-50%);
          font-size: 13px; pointer-events: none; opacity: .5;
        }
        .nb-search {
          width: 100%; padding: 8px 14px 8px 34px;
          font-family: 'Plus Jakarta Sans', sans-serif; font-size: 13px;
          border-radius: 12px; border: 1.5px solid rgba(99,102,241,0.14);
          background: rgba(99,102,241,0.04); color: #111827;
          outline: none; transition: all .2s;
        }
        .nb-search::placeholder { color: #9ca3af; }
        .nb-search:focus {
          border-color: #6366f1; background: #fff;
          box-shadow: 0 0 0 3px rgba(99,102,241,0.12);
        }
        html.dark .nb-search {
          background: rgba(255,255,255,0.07);
          border-color: rgba(255,255,255,0.10);
          color: #f1f5f9;
        }
        html.dark .nb-search::placeholder { color: rgba(255,255,255,0.28); }
        html.dark .nb-search:focus {
          border-color: #818cf8;
          background: rgba(99,102,241,0.12);
          box-shadow: 0 0 0 3px rgba(99,102,241,0.20);
        }

        /* Search dropdown */
        .nb-dd {
          position: absolute; top: calc(100% + 6px); left: 0; right: 0;
          background: #fff; border: 1.5px solid rgba(99,102,241,0.14);
          border-radius: 14px; box-shadow: 0 12px 40px rgba(99,102,241,0.14);
          overflow: hidden; z-index: 400;
          animation: nbDd .18s ease;
        }
        @keyframes nbDd { from{opacity:0;transform:translateY(-5px)} to{opacity:1;transform:translateY(0)} }
        html.dark .nb-dd {
          background: #100e28;
          border-color: rgba(255,255,255,0.10);
          box-shadow: 0 12px 40px rgba(0,0,0,0.6);
        }
        .nb-dd-item {
          padding: 10px 14px; font-size: 13px; font-weight: 500;
          cursor: pointer; color: #374151;
          border-bottom: 1px solid rgba(99,102,241,0.06);
          transition: all .15s;
        }
        .nb-dd-item:last-child { border-bottom: none; }
        .nb-dd-item:hover { background: rgba(99,102,241,0.07); color: #4338ca; padding-left: 18px; }
        html.dark .nb-dd-item { color: #e2e8f0; border-bottom-color: rgba(255,255,255,0.05); }
        html.dark .nb-dd-item:hover { background: rgba(255,255,255,0.07); color: #a5b4fc; }

        /* Right side controls */
        .nb-right { display: flex; align-items: center; gap: 8px; margin-left: auto; }

        .nb-lang {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 12px; font-weight: 600;
          padding: 6px 10px; border-radius: 9px; cursor: pointer; outline: none;
          border: 1.5px solid rgba(99,102,241,0.13);
          background: rgba(99,102,241,0.04); color: #374151;
          transition: border-color .2s;
        }
        .nb-lang:focus { border-color: #6366f1; }
        html.dark .nb-lang {
          background: rgba(255,255,255,0.07);
          border-color: rgba(255,255,255,0.10);
          color: #f1f5f9;
        }
        html.dark .nb-lang option { background: #0f0c23; color: #f1f5f9; }

        .nb-theme-btn {
          width: 36px; height: 36px; border-radius: 50%; border: none;
          cursor: pointer; font-size: 16px; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
          background: rgba(99,102,241,0.08);
          transition: all .25s;
        }
        html.dark .nb-theme-btn { background: rgba(255,255,255,0.09); }
        .nb-theme-btn:hover { transform: scale(1.15) rotate(20deg); box-shadow: 0 0 14px rgba(99,102,241,0.35); }

        .nb-uname {
          font-size: 13px; font-weight: 600; color: #374151; white-space: nowrap;
        }
        html.dark .nb-uname { color: rgba(255,255,255,0.75); }
        @media(max-width:767px) { .nb-uname { display: none; } }

        .nb-avatar {
          width: 38px; height: 38px; border-radius: 50%; flex-shrink: 0;
          background: linear-gradient(135deg, #34d399, #6366f1);
          color: #fff; font-size: 15px; font-weight: 800;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; user-select: none;
          box-shadow: 0 0 0 2.5px rgba(52,211,153,0.35);
          transition: transform .2s, box-shadow .2s;
        }
        .nb-avatar:hover {
          transform: scale(1.1);
          box-shadow: 0 0 0 3px rgba(52,211,153,0.5), 0 0 18px rgba(52,211,153,0.3);
        }

        .nb-menu {
          position: absolute; right: 28px; top: 56px; width: 168px;
          background: #fff; border: 1.5px solid rgba(99,102,241,0.12);
          border-radius: 14px; box-shadow: 0 12px 40px rgba(99,102,241,0.14);
          overflow: hidden; z-index: 400;
          animation: nbDd .2s cubic-bezier(.34,1.56,.64,1);
        }
        html.dark .nb-menu {
          background: #100e28;
          border-color: rgba(255,255,255,0.10);
          box-shadow: 0 12px 40px rgba(0,0,0,0.6);
        }
        .nb-logout {
          width: 100%; text-align: left; padding: 12px 16px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 13px; font-weight: 600;
          border: none; background: transparent;
          cursor: pointer; color: #ef4444;
          transition: all .15s;
        }
        .nb-logout:hover { background: rgba(239,68,68,0.08); padding-left: 20px; }
        html.dark .nb-logout { color: #fca5a5; }
        html.dark .nb-logout:hover { background: rgba(239,68,68,0.14); }

        @media(max-width:767px) { .nb-search-wrap { display: none; } }
      `}</style>

      <nav className="nb-nav">
        {/* Logo */}
        <h1 className="nb-logo" onClick={() => navigate("/home")}>ExamPrep</h1>

        {/* Search */}
        <div className="nb-search-wrap">
          <span className="nb-search-ico">🔍</span>
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder={t("navbar.searchPlaceholder", "Search exams…")}
            className="nb-search"
          />
          {results.length > 0 && (
            <div className="nb-dd">
              {results.map(exam => (
                <div key={exam.id} className="nb-dd-item"
                  onClick={() => { navigate(`/exam/${exam.id}`); setResults([]); setQuery(""); }}>
                  {exam.name}
                  <span style={{fontSize:11,color:"#9ca3af",marginLeft:6}}>
                    ({exam.subjectCount} {t("exam.subjects","subjects")})
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Controls */}
        <div className="nb-right" ref={menuRef}>
          <select value={i18n.language} onChange={e => changeLanguage(e.target.value)} className="nb-lang">
            <option value="en">English</option>
            <option value="hi">हिंदी</option>
            <option value="mr">मराठी</option>
          </select>

          <button onClick={toggleDark} className="nb-theme-btn" title="Toggle theme">
            {dark ? "🌙" : "☀️"}
          </button>

          <span className="nb-uname">{name}</span>

          <div className="nb-avatar" onClick={() => setOpen(o => !o)}>{initials}</div>

          {open && (
            <div className="nb-menu">
              <button className="nb-logout" onClick={logout}>
                🚪 {t("navbar.logout", "Logout")}
              </button>
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

export default UserNavbar;
