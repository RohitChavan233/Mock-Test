import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

const SLIDES = [
  { titleKey: "landing.slide1.title", highlightKey: "landing.slide1.highlight", descKey: "landing.slide1.desc", featureKeys: "landing.slide1.features" },
  { titleKey: "landing.slide2.title", highlightKey: "landing.slide2.highlight", descKey: "landing.slide2.desc", featureKeys: "landing.slide2.features" },
  { titleKey: "landing.slide3.title", highlightKey: "landing.slide3.highlight", descKey: "landing.slide3.desc", featureKeys: "landing.slide3.features" },
];

const LandingPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [idx, setIdx] = useState(0);

  /* ✅ Dark mode via local state + html class — NO page reload */
  const [dark, setDark] = useState(() => localStorage.getItem("theme") !== "light");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  const toggleDark = () => setDark(d => !d);

  /* Auto-advance slides */
  useEffect(() => {
    const id = setInterval(() => setIdx(p => (p + 1) % SLIDES.length), 5000);
    return () => clearInterval(id);
  }, []);

  const slide = SLIDES[idx];
  const features = t(slide.featureKeys, {
    returnObjects: true,
    defaultValue: ["AI-powered recommendations", "Topic-wise practice", "Real exam simulation", "Instant feedback"]
  });

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        /* ══ Root backgrounds ══ */
        .lp-root {
          font-family: 'Plus Jakarta Sans', sans-serif;
          min-height: 100vh; display: flex; flex-direction: column;
          position: relative; overflow: hidden;
          transition: background .4s, color .4s;
        }
        .lp-dark  { background: #0d0b1e; color: #f1f5f9; }
        .lp-light { background: linear-gradient(150deg, #f0edff 0%, #e8f5ef 50%, #eff0ff 100%); color: #111827; }

        /* ══ Orbs ══ */
        .lp-orb { position: fixed; border-radius: 50%; pointer-events: none; filter: blur(110px); z-index: 0; }
        .lp-dark  .lp-o1 { width:550px;height:550px;top:-150px;left:-100px;background:rgba(99,102,241,0.20);animation:orbF 16s ease-in-out infinite; }
        .lp-dark  .lp-o2 { width:450px;height:450px;bottom:-100px;right:-100px;background:rgba(168,85,247,0.16);animation:orbF 20s ease-in-out infinite 4s; }
        .lp-dark  .lp-o3 { width:300px;height:300px;top:55%;left:58%;background:rgba(52,211,153,0.12);animation:orbF 12s ease-in-out infinite 2s reverse; }
        .lp-light .lp-o1 { width:500px;height:500px;top:-120px;left:-80px;background:rgba(99,102,241,0.09);animation:orbF 16s ease-in-out infinite; }
        .lp-light .lp-o2 { width:420px;height:420px;bottom:-80px;right:-80px;background:rgba(168,85,247,0.08);animation:orbF 20s ease-in-out infinite 4s; }
        .lp-light .lp-o3 { width:280px;height:280px;top:55%;left:58%;background:rgba(52,211,153,0.07);animation:orbF 12s ease-in-out infinite 2s reverse; }
        @keyframes orbF{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-50px) scale(1.07)}}

        /* ══ Grid ══ */
        .lp-grid { position:fixed;inset:0;z-index:0;pointer-events:none; }
        .lp-dark  .lp-grid { background-image:linear-gradient(rgba(255,255,255,.022) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.022) 1px,transparent 1px);background-size:48px 48px; }
        .lp-light .lp-grid { background-image:linear-gradient(rgba(99,102,241,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(99,102,241,.04) 1px,transparent 1px);background-size:48px 48px; }

        /* ══ Navbar ══ */
        .lp-nav {
          position: relative; z-index: 100;
          display: flex; justify-content: space-between; align-items: center;
          padding: 16px 40px; gap: 16px;
          backdrop-filter: blur(24px);
          border-bottom: 1px solid;
          animation: lpNavIn .4s ease;
        }
        @keyframes lpNavIn{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}
        .lp-dark  .lp-nav { background:rgba(13,11,30,.80);border-bottom-color:rgba(255,255,255,.07);box-shadow:0 2px 28px rgba(0,0,0,.45); }
        .lp-light .lp-nav { background:rgba(255,255,255,.88);border-bottom-color:rgba(99,102,241,.10);box-shadow:0 2px 20px rgba(99,102,241,.08); }

        .lp-brand {
          font-size: 20px; font-weight: 900; letter-spacing: -.03em;
          background: linear-gradient(135deg, #818cf8, #34d399);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }
        .lp-dark  .lp-brand-s { color: rgba(255,255,255,.50); font-weight: 600; font-size: 18px; -webkit-text-fill-color: rgba(255,255,255,.50); }
        .lp-light .lp-brand-s { color: #6b7280; font-weight: 600; font-size: 18px; -webkit-text-fill-color: #6b7280; }

        .lp-nav-r { display: flex; align-items: center; gap: 10px; }

        /* Theme toggle */
        .lp-toggle {
          width: 38px; height: 38px; border-radius: 50%; border: none;
          cursor: pointer; font-size: 17px;
          display: flex; align-items: center; justify-content: center; transition: all .25s;
        }
        .lp-dark  .lp-toggle { background: rgba(255,255,255,.08); }
        .lp-light .lp-toggle { background: rgba(99,102,241,.08); }
        .lp-toggle:hover { transform: scale(1.15) rotate(20deg); box-shadow: 0 0 16px rgba(99,102,241,.4); }

        /* Nav buttons */
        .lp-btn-out {
          padding: 9px 20px; border-radius: 11px; font-size: 13.5px; font-weight: 600;
          border: 1.5px solid; background: transparent; cursor: pointer;
          font-family: 'Plus Jakarta Sans', sans-serif; transition: all .22s;
        }
        .lp-dark  .lp-btn-out { border-color:rgba(255,255,255,.15);color:rgba(255,255,255,.75); }
        .lp-dark  .lp-btn-out:hover { background:rgba(255,255,255,.09);border-color:rgba(255,255,255,.30);color:#fff;transform:translateY(-1px); }
        .lp-light .lp-btn-out { border-color:rgba(99,102,241,.22);color:#4338ca; }
        .lp-light .lp-btn-out:hover { background:rgba(99,102,241,.07);border-color:#6366f1;transform:translateY(-1px); }

        .lp-btn-prim {
          padding: 9px 22px; border-radius: 11px; font-size: 13.5px; font-weight: 700;
          background: linear-gradient(135deg, #6366f1, #a855f7); color: #fff;
          border: none; cursor: pointer;
          box-shadow: 0 4px 18px rgba(99,102,241,.40);
          transition: all .22s; font-family: 'Plus Jakarta Sans', sans-serif;
        }
        .lp-btn-prim:hover { transform:translateY(-2px);filter:brightness(1.1);box-shadow:0 8px 28px rgba(99,102,241,.55); }

        /* ══ Hero ══ */
        .lp-main {
          position: relative; z-index: 10; flex: 1;
          display: flex; align-items: center; justify-content: center; padding: 32px 20px;
        }
        .lp-hero {
          width: 100%; max-width: 720px;
          backdrop-filter: blur(32px) saturate(160%);
          border: 1.5px solid; border-radius: 28px; padding: 48px 44px;
          display: flex; flex-direction: column; align-items: center; gap: 22px; text-align: center;
          animation: lpHeroIn .7s cubic-bezier(.34,1.56,.64,1);
          transition: background .3s, border-color .3s;
        }
        @keyframes lpHeroIn{from{opacity:0;transform:scale(.93) translateY(24px)}to{opacity:1;transform:scale(1) translateY(0)}}
        .lp-dark  .lp-hero { background:rgba(15,12,35,.88);border-color:rgba(255,255,255,.09);box-shadow:0 24px 80px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.06); }
        .lp-light .lp-hero { background:rgba(255,255,255,.94);border-color:rgba(99,102,241,.14);box-shadow:0 24px 80px rgba(99,102,241,.12),inset 0 1px 0 rgba(255,255,255,.9); }

        /* Dots */
        .lp-dots { display: flex; gap: 8px; }
        .lp-dot { width: 8px; height: 8px; border-radius: 50%; border: none; cursor: pointer; transition: all .3s; }
        .lp-dot-on  { background: linear-gradient(135deg,#6366f1,#34d399); transform: scale(1.35); box-shadow: 0 0 10px rgba(99,102,241,.5); }
        .lp-dot-off { background: rgba(99,102,241,.22); }
        .lp-dot-off:hover { background: rgba(99,102,241,.40); }

        /* Headline */
        .lp-h2 {
          font-size: clamp(30px,5.5vw,58px); font-weight: 900;
          letter-spacing: -.03em; line-height: 1.1;
          animation: lpTxt .4s ease;
        }
        @keyframes lpTxt{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
        .lp-dark  .lp-h2 { background:linear-gradient(135deg,#e2e8f0,#818cf8,#34d399);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text; }
        .lp-light .lp-h2 { background:linear-gradient(135deg,#1e1b4b,#6366f1,#059669);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text; }

        .lp-hl {
          font-size: clamp(15px,2.5vw,22px); font-weight: 700; animation: lpTxt .4s ease .05s both;
          background: linear-gradient(135deg,#818cf8,#c084fc);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }

        .lp-desc { font-size: 15px; line-height: 1.75; max-width: 530px; animation: lpTxt .4s ease .1s both; }
        .lp-dark  .lp-desc { color: rgba(255,255,255,.54); }
        .lp-light .lp-desc { color: #4b5563; }

        /* Features */
        .lp-feats { display: grid; grid-template-columns: 1fr; gap: 12px; width: 100%; animation: lpTxt .4s ease .15s both; }
        @media(min-width:540px) { .lp-feats { grid-template-columns: 1fr 1fr; } }

        .lp-feat {
          border: 1.5px solid; border-radius: 14px; padding: 14px 16px;
          font-size: 13.5px; font-weight: 500;
          display: flex; align-items: flex-start; gap: 10px; text-align: left;
          transition: all .22s; animation: lpFeat .4s ease both;
        }
        @keyframes lpFeat{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
        .lp-dark  .lp-feat { background:rgba(255,255,255,.05);border-color:rgba(255,255,255,.08);color:rgba(255,255,255,.73); }
        .lp-dark  .lp-feat:hover { background:rgba(99,102,241,.10);border-color:rgba(99,102,241,.30);transform:translateY(-3px);box-shadow:0 6px 22px rgba(99,102,241,.15); }
        .lp-light .lp-feat { background:rgba(99,102,241,.04);border-color:rgba(99,102,241,.13);color:#374151; }
        .lp-light .lp-feat:hover { background:rgba(99,102,241,.09);border-color:rgba(99,102,241,.30);transform:translateY(-3px);box-shadow:0 6px 22px rgba(99,102,241,.10); }
        .lp-feat-dot { width:7px;height:7px;border-radius:50%;flex-shrink:0;margin-top:5px;background:linear-gradient(135deg,#6366f1,#34d399); }

        /* CTA */
        .lp-cta {
          position: relative; overflow: hidden;
          padding: 16px 52px; border-radius: 16px; font-size: 16px; font-weight: 800;
          color: #fff; border: none; cursor: pointer;
          background: linear-gradient(135deg,#6366f1,#a855f7,#34d399);
          box-shadow: 0 6px 28px rgba(99,102,241,.50);
          transition: all .25s; letter-spacing: .01em;
          font-family: 'Plus Jakarta Sans', sans-serif;
          animation: lpTxt .5s ease .3s both;
        }
        .lp-cta:hover { transform:translateY(-3px) scale(1.03);box-shadow:0 12px 40px rgba(99,102,241,.65); }
        .lp-cta-shim {
          position: absolute; inset: 0;
          background: linear-gradient(120deg,transparent,rgba(255,255,255,.28),transparent);
          animation: lpShim 3s linear infinite;
        }
        @keyframes lpShim{from{transform:translateX(-100%)}to{transform:translateX(200%)}}

        /* Footer */
        .lp-foot { position:relative;z-index:10;text-align:center;padding:20px;font-size:12.5px;border-top:1px solid; }
        .lp-dark  .lp-foot { color:rgba(255,255,255,.26);border-top-color:rgba(255,255,255,.05); }
        .lp-light .lp-foot { color:#9ca3af;border-top-color:rgba(99,102,241,.09); }

        @media(max-width:640px) { .lp-nav{padding:14px 16px;} .lp-hero{padding:28px 18px;} }
      `}</style>

      <div className={`lp-root ${dark ? "lp-dark" : "lp-light"}`}>
        <div className="lp-orb lp-o1" />
        <div className="lp-orb lp-o2" />
        <div className="lp-orb lp-o3" />
        <div className="lp-grid" />

        {/* ── Navbar ── */}
        <header className="lp-nav">
          <h1 className="lp-brand">
            {t("landing.brandPrimary", "ExamPrep")}
            <span className="lp-brand-s"> {t("landing.brandSecondary", "Student")}</span>
          </h1>

          <div className="lp-nav-r">
            {/* ✅ Toggle — ONLY changes state, no reload */}
            <button onClick={toggleDark} className="lp-toggle">
              {dark ? "🌙" : "☀️"}
            </button>

            <button onClick={() => navigate("/login")} className="lp-btn-out">
              {t("landing.login", "Login")}
            </button>

            <button onClick={() => navigate("/register")} className="lp-btn-prim">
              {t("landing.register", "Register")}
            </button>
          </div>
        </header>

        {/* ── Hero ── */}
        <main className="lp-main">
          <div className="lp-hero">
            {/* Slide dots */}
            <div className="lp-dots">
              {SLIDES.map((_, i) => (
                <button key={i}
                  className={`lp-dot ${i === idx ? "lp-dot-on" : "lp-dot-off"}`}
                  onClick={() => setIdx(i)} />
              ))}
            </div>

            <h2 className="lp-h2" key={idx + "h"}>
              {t(slide.titleKey, "Ace Every Exam")}
            </h2>

            <p className="lp-hl" key={idx + "hl"}>
              {t(slide.highlightKey, "Smart Preparation")}
            </p>

            <p className="lp-desc" key={idx + "d"}>
              {t(slide.descKey, "Practice smarter and score higher with personalised tests.")}
            </p>

            <div className="lp-feats" key={idx + "f"}>
              {(Array.isArray(features) ? features : []).map((f, i) => (
                <div key={i} className="lp-feat" style={{ animationDelay: `${i * .1}s` }}>
                  <span className="lp-feat-dot" />{f}
                </div>
              ))}
            </div>

            <button onClick={() => navigate("/login")} className="lp-cta">
              {t("landing.startPractice", "Start Practising Free")}
              <span className="lp-cta-shim" />
            </button>
          </div>
        </main>

        <footer className="lp-foot">
          {t("landing.footer", "© 2026 ExamPrep. All rights reserved.")}
        </footer>
      </div>
    </>
  );
};

export default LandingPage;
