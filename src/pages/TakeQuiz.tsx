import MultipleChoice from "../components/MultiChoice";
import { useEffect, useState } from "react";

import { useNavigate, useParams } from "react-router";
import type { CreateAttemptRequest } from "../types/history";
import { useAuth } from "../context/AuthContext";
import type { Quiz } from "../types/quiz";
import { createAttempt, getQuizbyId } from "../api/quiz";


const TakeQuiz = () => {
  const {id} = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState<Quiz | null>(null)
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const {user} = useAuth();
  const quizId = Number(id);//converting string from params to num
  useEffect(()=>{
    if (!id) return;
   
  
    const fetchQuiz = async()=>{
      const res = await getQuizbyId(quizId)
      console.log("Quiz API Response:", res);
      setQuiz(res.data)
    };

    fetchQuiz();
  
  }, [id]);
  if (!quiz) return <h1>Quiz not found</h1>;
  

  const handleSubmit = async() =>{
    if (!user) return;
    
    const payload: CreateAttemptRequest = {
    quizId: quiz.id,
    userId: user.id,
    answers: Object.entries(answers).map(([questionId, selectedOptionId]) => ({
      questionId: Number(questionId),
      selectedOptionId,
    })),
  }
    try{
      await createAttempt(quizId, payload)
      console.log("attempt saved" )
      console.log("payload:", payload);
    }catch(error){
      console.error("Error saving attempt", error)
    }
    
  
  
  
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
    <div >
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