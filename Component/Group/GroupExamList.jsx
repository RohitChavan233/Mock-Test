import { useEffect, useState } from "react";
import api from "../Api/axios";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const GroupExamList = () => {
  const { t } = useTranslation();

  const [groups, setGroups] = useState([]);

  const [exams, setExams] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [topics, setTopics] = useState([]);

  const [examId, setExamId] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [topicId, setTopicId] = useState("");

  const [inviteCode, setInviteCode] = useState("");

  const navigate = useNavigate();

  /* ================= LOAD GROUPS ================= */
  const loadMyGroups = async () => {
    const res = await api.get("/group-exam/my-groups");
    setGroups(res.data);
  };

  /* ================= LOAD EXAMS ================= */
  const loadExams = async () => {
    const res = await api.get("/exam-data/exams");
    setExams(res.data);
  };

  /* ================= LOAD SUBJECTS ================= */
  const loadSubjects = async (id) => {
    setExamId(id);
    setSubjectId("");
    setTopicId("");
    setTopics([]);

    const res = await api.get(`/exam-data/subjects/${id}`);
    setSubjects(res.data);
  };

  /* ================= LOAD TOPICS ================= */
  const loadTopics = async (id) => {
    setSubjectId(id);
    setTopicId("");

    const res = await api.get(`/exam-data/topics/${id}`);
    setTopics(res.data);
  };

  useEffect(() => {
    loadMyGroups();
    loadExams();
  }, []);

  /* ================= CREATE GROUP ================= */
  const createGroup = async () => {
    if (!topicId) {
      alert("Select topic first");
      return;
    }

    await api.post(`/group-exam/create?topicId=${topicId}`);
    loadMyGroups();
  };

  /* ================= JOIN GROUP ================= */
  const joinGroup = async () => {
    const res = await api.post(`/group-exam/join/${inviteCode}`);
    navigate(`/group-exams/${res.data.id}`);
  };

  return (
    <div className="p-6">

      <h2 className="text-xl font-bold mb-4">
        👥 {t("group.myGroups")}
      </h2>

      {/* ================= CREATE GROUP ================= */}

      <div className="flex gap-2 mb-4 flex-wrap">

        {/* EXAM */}
        <select
          value={examId}
          onChange={(e) => loadSubjects(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">Select Exam</option>

          {exams.map(e => (
            <option key={e.id} value={e.id}>
              {e.name}
            </option>
          ))}
        </select>

        {/* SUBJECT */}
        <select
          value={subjectId}
          onChange={(e) => loadTopics(e.target.value)}
          className="border p-2 rounded"
          disabled={!examId}
        >
          <option value="">Select Subject</option>

          {subjects.map(s => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>

        {/* TOPIC */}
        <select
          value={topicId}
          onChange={(e) => setTopicId(e.target.value)}
          className="border p-2 rounded"
          disabled={!subjectId}
        >
          <option value="">Select Topic</option>

          {topics.map(t => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>

        {/* CREATE BUTTON */}
        <button
          onClick={createGroup}
          className="bg-blue-600 text-white px-4 rounded"
        >
          {t("group.create")}
        </button>

      </div>

      {/* ================= JOIN GROUP ================= */}

      <div className="flex gap-2 mb-6">
        <input
          placeholder={t("group.inviteCode")}
          value={inviteCode}
          onChange={e => setInviteCode(e.target.value)}
          className="border p-2 rounded w-40"
        />

        <button
          onClick={joinGroup}
          className="bg-green-600 text-white px-4 rounded"
        >
          {t("group.join")}
        </button>
      </div>

      {/* ================= MY GROUPS ================= */}

      {groups.length === 0 && (
        <p className="text-gray-500">
          {t("group.noGroups")}
        </p>
      )}

      {groups.map(g => (
        <div
          key={g.id}
          onClick={() => navigate(`/group-exams/${g.id}`)}
          className="border p-3 rounded mb-2 cursor-pointer hover:bg-gray-50"
        >
          <p>
            <b>{t("group.invite")}:</b> {g.inviteCode}
          </p>

          <p>
            <b>{t("group.status")}:</b>{" "}
            {g.started ? t("group.started") : t("group.waiting")}
          </p>

          <p>
            <b>Players:</b> {g.participants?.length || 0}
          </p>
        </div>
      ))}

    </div>
  );
};

export default GroupExamList;