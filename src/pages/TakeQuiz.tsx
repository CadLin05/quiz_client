import MultipleChoice from "../components/MultiChoice";
import { useState } from "react";
import { mockQuizzes } from "../api/mock";
import { useNavigate, useParams } from "react-router";
import type { CreateHistoryRequest } from "../types/history";
import { useAuth } from "../context/AuthContext";

const TakeQuiz = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const quiz = mockQuizzes.find((q) => q.id === Number(id));
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const {user} = useAuth();

  if (!quiz) return <h1>Quiz not found</h1>;
  
  
  const handleSubmit = () =>{
    if (!user) return;

    const payload: CreateHistoryRequest = {
    quizId: quiz.id,
    userId: user.id,
    answers: Object.entries(answers).map(([questionId, selectedOptionId]) => ({
      questionId: Number(questionId),
      selectedOptionId,
    })),
  };

  console.log(payload);

  // later:
  // await api.post("/attempts", payload)
  console.log(answers);
  navigate("/dashboard")

  /* const score = quiz.questions.filter(
    (q) => answers[q.id] === q.correctOptionId
  ).length;

  const attempt = {
    quizId: quiz.id,
    quizTitle: quiz.title,
    userId: user.id,
    score,
    total: quiz.questions.length,
    date: new Date().toISOString(),
  };

  const existing = JSON.parse(localStorage.getItem("attempts") || "[]");

  localStorage.setItem(
    "attempts",
    JSON.stringify([...existing, attempt])
  );
*/
};
    
  
  return (
    <div>
      <h1>{quiz.title}</h1>

      {quiz.questions.map((q) => (
        <MultipleChoice
          key={q.id}
          questionId={q.id}
          questionText={q.questionText}
          options={q.options}
          selectedOptionId={answers[q.id] ?? null}
          onSelect={(optionId) =>
            setAnswers((prev) => ({
              ...prev,
              [q.id]: optionId,
            }))
          }
        />
      ))}

      <button onClick={handleSubmit}>
        Submit Quiz
      </button>
    </div>
  );
}

export default TakeQuiz;





/*import { mockQuizzes } from "../api/mock";
import { useParams } from "react-router";

const TakeQuiz = () => {
  const { id } = useParams();

  const quiz = mockQuizzes.find((q) => q.id === Number(id));

  if (!quiz) return <h1>Quiz not found</h1>;

  return (
    <div>
      <h1>{quiz.title}</h1>
      {quiz.questions.map((q) => (
        <div key={q.id}>
          <h3>{q.questionText}</h3>
        </div>
      ))}
    </div>
  );
}
export default TakeQuiz*/