import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../Api/axios";
import { useTranslation } from "react-i18next";

const Leaderboard = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadLeaderboard = async () => {
    try {
      const res = await api.get(`/group-exam/${id}/leaderboard`);
      setRows(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Leaderboard load failed", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLeaderboard();

    // refresh leaderboard every 3 seconds
    const interval = setInterval(loadLeaderboard, 3000);
    return () => clearInterval(interval);
  }, [id]);

  const deleteExam = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this exam?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/group-exam/${id}`);
      alert("Exam deleted successfully");
      navigate("/group-exams");
    } catch (err) {
      alert("Failed to delete exam");
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        {t("common.loading")}
      </div>
    );
  }

  return (
    <div className="p-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">
          🏆 {t("leaderboard.title")}
        </h2>

        <button
          onClick={deleteExam}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
        >
          Delete Exam
        </button>
      </div>

      {/* Leaderboard Table */}
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2">{t("leaderboard.rank")}</th>
            <th className="p-2">{t("leaderboard.user")}</th>
            <th className="p-2">
              {t("leaderboard.correctAttempted")}
            </th>
            <th className="p-2">{t("leaderboard.time")}</th>
          </tr>
        </thead>

        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan="4" className="p-4 text-center">
                No results yet
              </td>
            </tr>
          ) : (
            rows.map((p, index) => (
              <tr key={p.userId} className="border-t text-center">
                <td className="p-2">{index + 1}</td>
                <td className="p-2">{p.username}</td>
                <td className="p-2">
                  {p.score} / {p.attempted}
                </td>
                <td className="p-2">
                  {p.timeTaken}s
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

    </div>  
  );
};

export default Leaderboard;