import UserNavbar from "./UserNavbar";
import UserSidebar from "./UserSidebar";

/**
 * UserLayout
 * ──────────────────────────────────────────────
 * • Navbar + Sidebar ALWAYS stay mounted.
 * • Only <main> (children) swaps on route change.
 * • Dark mode: toggling `html.dark` class — no reload.
 * • Light bg: #f0f2fa   Dark bg: #080617
 */
const UserLayout = ({ children }) => {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          font-family: 'Plus Jakarta Sans', sans-serif;
          background: #f0f2fa;
          color: #111827;
          transition: background .3s, color .3s;
        }
        html.dark body {
          background: #080617;
          color: #f1f5f9;
        }

        /* ── Shell ── */
        .ul-shell {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
        }

        .ul-body {
          display: flex;
          flex: 1;
          min-height: 0;
        }

        /* ── Main content area ── */
        .ul-main {
          flex: 1;
          min-width: 0;
          overflow-y: auto;
          padding: 28px 32px;
          background: #f0f2fa;
          transition: background .3s;
        }
        html.dark .ul-main {
          background: #080617;
        }

        @media (max-width: 767px) {
          .ul-main { padding: 18px 14px; }
        }
      `}</style>

      <div className="ul-shell">
        <UserNavbar />

        <div className="ul-body">
          <UserSidebar />
          <main className="ul-main">
            {children}
          </main>
        </div>
      </div>
    </>
  );
};

export default UserLayout;
