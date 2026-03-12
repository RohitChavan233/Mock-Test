import { useEffect, useState } from "react";
import api from "../../Api/axios";
import { useTranslation } from "react-i18next";
import UserLayout from "../UserLayout";

const HistoryPage = () => {
  const { t } = useTranslation();
  const [attempts, setAttempts] = useState([]);

  useEffect(() => {
    api.get("/user/test/attempts")
      .then(res => setAttempts(res.data))
      .catch(() => {});
  }, []);

  return (
    <UserLayout>
      <>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');
          @keyframes hpRow{from{opacity:0;transform:translateX(-6px)}to{opacity:1;transform:translateX(0)}}

          .hp-title{
            font-family:'Plus Jakarta Sans',sans-serif;
            font-size:22px;font-weight:800;letter-spacing:-.02em;
            color:#111827;margin-bottom:20px;position:relative;display:inline-block;
            animation:hpTi .4s ease;
          }
          @keyframes hpTi{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}
          .hp-title::after{content:'';position:absolute;bottom:-4px;left:0;width:36px;height:3px;border-radius:2px;background:linear-gradient(90deg,#6366f1,#34d399);}
          html.dark .hp-title{color:#f1f5f9;}

          /* Table wrapper */
          .hp-wrap{
            background:#fff;border:1.5px solid rgba(99,102,241,0.10);border-radius:18px;
            overflow:hidden;box-shadow:0 4px 24px rgba(99,102,241,0.07);overflow-x:auto;
          }
          html.dark .hp-wrap{background:rgba(255,255,255,0.04);border-color:rgba(255,255,255,0.08);box-shadow:0 4px 24px rgba(0,0,0,0.3);}

          .hp-table{width:100%;font-size:13px;border-collapse:collapse;min-width:640px;}

          /* Header row */
          .hp-thead{background:linear-gradient(135deg,rgba(99,102,241,0.07),rgba(52,211,153,0.05));border-bottom:1.5px solid rgba(99,102,241,0.10);}
          html.dark .hp-thead{background:rgba(255,255,255,0.05);border-bottom-color:rgba(255,255,255,0.07);}

          .hp-th{padding:13px 14px;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#6b7280;text-align:left;}
          html.dark .hp-th{color:rgba(255,255,255,0.45);}
          .hp-th-c{text-align:center;}
          .hp-th-g{color:#059669!important;}
          html.dark .hp-th-g{color:#34d399!important;}
          .hp-th-r{color:#dc2626!important;}
          html.dark .hp-th-r{color:#fca5a5!important;}

          /* Body rows */
          .hp-row{border-top:1px solid rgba(99,102,241,0.06);transition:background .15s;animation:hpRow .35s ease both;}
          html.dark .hp-row{border-top-color:rgba(255,255,255,0.05);}
          .hp-row:hover{background:rgba(99,102,241,0.04);}
          html.dark .hp-row:hover{background:rgba(255,255,255,0.04);}

          /* Cells — ALL must have explicit dark text */
          .hp-td{padding:12px 14px;vertical-align:middle;color:#374151;font-family:'Plus Jakarta Sans',sans-serif;}
          html.dark .hp-td{color:#e2e8f0;}
          .hp-td-c{text-align:center;}

          .hp-date-badge{
            font-size:12px;font-weight:600;color:#6b7280;
            background:rgba(99,102,241,0.07);padding:4px 9px;border-radius:7px;white-space:nowrap;
            border:1px solid rgba(99,102,241,0.12);
          }
          html.dark .hp-date-badge{background:rgba(99,102,241,0.15);color:rgba(255,255,255,0.62);border-color:rgba(99,102,241,0.25);}

          .hp-bold{font-weight:700;color:#111827;}
          html.dark .hp-bold{color:#f1f5f9;}
          .hp-muted{color:#6b7280;font-weight:500;}
          html.dark .hp-muted{color:rgba(255,255,255,0.50);}

          .hp-badge-g{display:inline-block;padding:3px 10px;border-radius:8px;font-size:12px;font-weight:700;background:rgba(16,185,129,0.12);color:#059669;border:1px solid rgba(16,185,129,0.20);}
          html.dark .hp-badge-g{background:rgba(16,185,129,0.18);color:#34d399;border-color:rgba(16,185,129,0.28);}
          .hp-badge-r{display:inline-block;padding:3px 10px;border-radius:8px;font-size:12px;font-weight:700;background:rgba(239,68,68,0.10);color:#dc2626;border:1px solid rgba(239,68,68,0.18);}
          html.dark .hp-badge-r{background:rgba(239,68,68,0.16);color:#fca5a5;border-color:rgba(239,68,68,0.26);}

          .hp-score{display:inline-block;padding:4px 12px;border-radius:20px;font-size:12.5px;font-weight:800;}

          /* Empty */
          .hp-empty{padding:56px 20px;text-align:center;border-top:1px solid rgba(99,102,241,0.06);}
          html.dark .hp-empty{border-top-color:rgba(255,255,255,0.05);}
          .hp-empty-icon{font-size:38px;margin-bottom:12px;}
          .hp-empty-text{font-size:14px;font-weight:600;color:#9ca3af;}
          html.dark .hp-empty-text{color:rgba(255,255,255,0.35);}
        `}</style>

        <h2 className="hp-title">{t("history.title", "Test History")}</h2>

        <div className="hp-wrap">
          <table className="hp-table">
            <thead className="hp-thead">
              <tr>
                <th className="hp-th">{t("history.date","Date")}</th>
                <th className="hp-th">{t("history.exam","Exam")}</th>
                <th className="hp-th">{t("history.subject","Subject")}</th>
                <th className="hp-th">{t("history.topic","Topic")}</th>
                <th className="hp-th hp-th-c">{t("history.total","Total")}</th>
                <th className="hp-th hp-th-c hp-th-g">✓ {t("history.correct","Correct")}</th>
                <th className="hp-th hp-th-c hp-th-r">✗ {t("history.wrong","Wrong")}</th>
                <th className="hp-th hp-th-c">{t("history.score","Score")}</th>
              </tr>
            </thead>
            <tbody>
              {attempts.map((a, i) => {
                const pct = a.scorePercent;
                const sc = pct >= 80 ? "#10b981" : pct >= 60 ? "#f59e0b" : "#ef4444";
                return (
                  <tr key={i} className="hp-row" style={{ animationDelay: `${i * .04}s` }}>
                    <td className="hp-td"><span className="hp-date-badge">{new Date(a.attemptedAt).toLocaleDateString()}</span></td>
                    <td className="hp-td"><span className="hp-bold">{a.exam}</span></td>
                    <td className="hp-td"><span className="hp-muted">{a.subject}</span></td>
                    <td className="hp-td"><span className="hp-muted">{a.topic}</span></td>
                    <td className="hp-td hp-td-c"><span className="hp-bold">{a.total}</span></td>
                    <td className="hp-td hp-td-c"><span className="hp-badge-g">{a.correct}</span></td>
                    <td className="hp-td hp-td-c"><span className="hp-badge-r">{a.wrong}</span></td>
                    <td className="hp-td hp-td-c">
                      <span className="hp-score"
                        style={{ background: `${sc}18`, color: sc, border: `1px solid ${sc}38` }}>
                        {pct}%
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {attempts.length === 0 && (
            <div className="hp-empty">
              <div className="hp-empty-icon">📋</div>
              <p className="hp-empty-text">{t("history.empty", "No history yet — take a test to see results!")}</p>
            </div>
          )}
        </div>
      </>
    </UserLayout>
  );
};

export default HistoryPage;
