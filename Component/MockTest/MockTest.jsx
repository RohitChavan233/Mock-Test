import React, { useEffect, useRef, useState } from "react";
import TestHeader from "./TestHeader";
import QuestionPanel from "./QuestionPanel";
import QuestionPalette from "./QuestionPalette";
import FooterControls from "./FooterControls";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import api from "../Api/axios";

import useAntiCheat from "../hooks/useAntiCheat";
import useFaceProctoring from "../hooks/useFaceProctoring";
import { enterFullscreen } from "../utils/fullscreen";
import { useTranslation } from "react-i18next";
import ScratchPad from "./ScratchPad";

const MAX_VIOLATIONS = 3;

function calculateCorrect(questions, answers) {
  let correct = 0;
  questions.forEach(q => {
    const ans = answers[q.id];
    if (ans && ans.selectedOption === q.correctOption) {
      correct++;
    }
  });
  return correct;
}

const MockTestPage = ({ mode = "SOLO", groupExamId = null }) => {
  const { t } = useTranslation();

  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [examName, setExamName] = useState("Mock Test");
  const [duration, setDuration] = useState(0);
  const [review, setReview] = useState(new Set());
  const [violations, setViolations] = useState(0);
const location = useLocation();
const [sessionId, setSessionId] = useState(null);

  const submitted = useRef(false);
  const navigate = useNavigate();
  const { topicId,examId  } = useParams();
  
const handleSubmit = async () => {
  console.log("Submitting answers:", answers);
  if (submitted.current) return;
  submitted.current = true;

  if (mode === "REAL") {
    const res = await api.post(
      `/real-exam/submit/${sessionId}`,
      answers
    );

    navigate("/result", { state: res.data });
    return;
  }
if (mode === "GROUP") {

  const score = calculateCorrect(questions, answers);
  const attempted = Object.keys(answers).length;
  const timeTaken = duration;

  await api.post(`/group-exam/${groupExamId}/submit`, {
    score,
    attempted,
    timeTaken
  });

  navigate(`/group-exams/${groupExamId}/leaderboard`);
  return;
}

  // SOLO
  const res = await api.post(
    `/user/test/submit?topicId=${topicId}`,
   { answers}
  );

  navigate("/result", { state: res.data });
};

  // ✅ SAFE VIOLATION HANDLER (fixes undefined)
  const registerViolation = (reason) => {
    const safeReason = reason || t("mock.genericViolation");

    setViolations(v => {
      const next = v + 1;

      if (next >= MAX_VIOLATIONS) {
        alert(t("mock.autosubmit"));
        handleSubmit();
        return next;
      }

      alert(`${t("mock.warning")} ${next}/${MAX_VIOLATIONS}: ${safeReason}`);
      return next;
    });
  };

  useAntiCheat({ onViolation: registerViolation });
  const { videoRef } = useFaceProctoring({ onViolation: registerViolation });

  useEffect(() => {
    enterFullscreen();
  }, []);

  useEffect(() => {
    const loadQuestions = async () => {
      let finalTopicId = topicId;

    if (mode === "REAL") {
  try {
    const res = await api.post("/real-exam/start", {
      examId: Number(examId),
      duration: location.state.duration
    });

    setQuestions(res.data.questions);
    setDuration(
      Math.floor(
        (new Date(res.data.endTime).getTime() - Date.now()) / 1000
      )
    );
    setSessionId(res.data.sessionId);
    return;

  } catch (err) {
    if (err.response?.status === 410) {
      alert("All questions exhausted for this exam");
      navigate("/real-exams");
      return;
    }
    throw err; // other errors
  }
}

      if (mode === "GROUP") {
        const g = await api.get(`/group-exam/${groupExamId}`);
        finalTopicId = g.data.topicId;
        setExamName("Group Exam");
      }

      const res = await api.get(`/user/questions?topicId=${finalTopicId}`);
      setQuestions(res.data);
      setDuration(res.data.length * 60);
    };

    loadQuestions();
  }, [topicId, groupExamId, mode]);

  if (questions.length === 0) {
    return (
      <div className="h-screen flex items-center justify-center">
        {t("common.loading")}
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        className="fixed top-4 right-4 w-32 h-24 bg-black border z-50"
      />

      <div className="fixed top-32 right-4 bg-red-100 text-red-700 p-2 rounded z-50">
        {t("mock.violations")}: {violations} / {MAX_VIOLATIONS}
      </div>

      <TestHeader
        examName={t(examName)}
        duration={duration}
        onTimeUp={handleSubmit}
      />

      <div className="flex flex-1 p-4 gap-4">
        <QuestionPanel
          question={questions[currentQ]}
          index={currentQ}
          answers={answers}
          setAnswers={setAnswers}
        />
        <ScratchPad />
        <QuestionPalette
          questions={questions}
          currentQ={currentQ}
          setCurrentQ={setCurrentQ}
          answers={answers}
          review={review}
        />
      </div>

      <FooterControls
        currentQ={currentQ}
        total={questions.length}
        setCurrentQ={setCurrentQ}
        review={review}
        setReview={setReview}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default MockTestPage;