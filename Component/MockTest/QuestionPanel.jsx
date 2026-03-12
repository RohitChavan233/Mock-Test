import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

const QuestionPanel = ({
  question,
  index,
  answers,
  setAnswers
}) => {

  const { t } = useTranslation();
  const startTimeRef = useRef(Date.now());
  const optionChangesRef = useRef(0);

  const saveAnswer = (payload) => {
    setAnswers(prev => ({
      ...prev,
      [question.id]: payload
    }));
  };

  /* ================= MCQ ================= */

  const handleMcq = (opt) => {

    console.log("Selected option:", opt);
  console.log("Question ID:", question.id);
  
    if (answers[question.id]) {
      optionChangesRef.current += 1;
    }

    saveAnswer({
      selected: opt
    });
  };

  /* ================= MULTI ================= */

  const handleMulti = (opt) => {
  console.log("Selected MULTI option:", opt);

    const existing =
      answers[question.id]?.selectedMultiple || [];

    let updated;

    if (existing.includes(opt)) {
      updated = existing.filter(x => x !== opt);
    } else {
      updated = [...existing, opt];
    }

    saveAnswer({
      selectedMultiple: updated
    });
  };

  /* ================= NAQ ================= */

  const handleNumeric = (val) => {

    saveAnswer({
      selectedNumeric: Number(val)
    });
  };

  useEffect(() => {

    startTimeRef.current = Date.now();
    optionChangesRef.current = 0;

  }, [question.id]);

  return (
    <div className="flex-1 bg-white p-6 rounded shadow">

      {/* QUESTION */}
      <h3 className="font-semibold mb-4">
        {t("mock.question")} {index + 1}. {question.question}
      </h3>

      {/* DIFFICULTY */}
      <p className="text-sm text-gray-500 mb-3">
        Difficulty: {question.difficulty}
      </p>

      {/* ================= MCQ ================= */}

      {question.type === "MCQ" &&
        question.options?.map((opt) => (

          <button
            key={opt}
            onClick={() => handleMcq(opt)}
            className={`block w-full text-left p-2 rounded mb-2 ${
              answers[question.id]?.selected === opt
                ? "bg-blue-200"
                : "bg-gray-100 hover:bg-gray-200"
            }`}
          >
            {opt}
          </button>

        ))}

      {/* ================= MULTI ================= */}

      {question.type === "MULTI" &&
        question.options?.map((opt) => (

          <label key={opt} className="block mb-2">

            <input
              type="checkbox"
              checked={
                answers[question.id]?.selectedMultiple?.includes(opt) || false
              }
              onChange={() => handleMulti(opt)}
              className="mr-2"
            />

            {opt}

          </label>

        ))}

      {/* ================= NAQ ================= */}

      {question.type === "NAQ" && (

        <input
          type="number"
          step="any"
          className="border p-2 w-full rounded"
          value={
            answers[question.id]?.selectedNumeric || ""
          }
          onChange={(e) =>
            handleNumeric(e.target.value)
          }
        />

      )}

    </div>
  );
};

export default QuestionPanel;