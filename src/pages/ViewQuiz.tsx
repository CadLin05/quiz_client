
import { mockQuizzes } from "../api/mock";
import {  useParams } from "react-router";


const ViewQuiz = () => {
  const { id } = useParams();

  const quiz = mockQuizzes.find((q) => q.id === Number(id));

  if (!quiz) return <h1>Quiz not found</h1>;

  return (
    <div>
      <h1>{quiz.title}</h1>
      <p>{quiz.description}</p>

      {quiz.questions.map((q) => (
        <div key={q.id}>
          <h3>{q.questionText}</h3>
          {q.options.map((opt, i) => (
            <p key={i}>
              {opt.text} {i === q.correctOption && "✔"}
            </p>
          ))}
        </div>
      ))}
    </div>
  );
};

export default ViewQuiz;