import { useNavigate } from "react-router-dom";

/**
 * LogoutButton
 * variant="default"    — subtle red ghost (for inside dashboards/navbars)
 * variant="prominent"  — filled red gradient (for standalone pages)
 */
const LogoutButton = ({ variant = "default" }) => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("name");
    localStorage.removeItem("userId");
    navigate("/login");
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700&display=swap');

        .lgb {
          display: inline-flex; align-items: center; gap: 7px;
          border-radius: 10px; border: none; cursor: pointer;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 13px; font-weight: 600; letter-spacing: .01em;
          transition: all .22s cubic-bezier(.4,0,.2,1);
          white-space: nowrap;
        }
        .lgb:active { transform: translateY(0) !important; }

        /* ── Default variant (light + dark) ── */
        .lgb--default {
          padding: 8px 16px;
          background: rgba(239,68,68,0.08);
          color: #dc2626;
          border: 1.5px solid rgba(239,68,68,0.18);
        }
        .lgb--default:hover {
          background: rgba(239,68,68,0.16);
          box-shadow: 0 4px 16px rgba(239,68,68,0.18);
          transform: translateY(-1px);
        }
        html.dark .lgb--default {
          background: rgba(239,68,68,0.10);
          color: #f87171;
          border-color: rgba(239,68,68,0.22);
        }
        html.dark .lgb--default:hover {
          background: rgba(239,68,68,0.22);
          box-shadow: 0 4px 16px rgba(239,68,68,0.25);
        }

        /* ── Prominent variant (light + dark) ── */
        .lgb--prominent {
          padding: 10px 22px;
          border-radius: 12px;
          background: linear-gradient(135deg, #ef4444, #dc2626);
          color: #fff;
          box-shadow: 0 4px 14px rgba(239,68,68,0.32);
        }
        .lgb--prominent:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(239,68,68,0.48);
          filter: brightness(1.08);
        }
        html.dark .lgb--prominent {
          box-shadow: 0 4px 14px rgba(239,68,68,0.40);
        }
        html.dark .lgb--prominent:hover {
          box-shadow: 0 8px 24px rgba(239,68,68,0.58);
        }

        .lgb-ico { font-size: 14px; line-height: 1; }
      `}</style>

      <button
        onClick={logout}
        className={`lgb lgb--${variant}`}
        title="Logout"
      >
        <span className="lgb-ico">🚪</span>
        Logout
      </button>
    </>
  );
};

export default LogoutButton;