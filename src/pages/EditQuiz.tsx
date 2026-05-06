import { useParams, useNavigate } from "react-router";
import { useEffect, useState } from "react";
import { getQuizbyId } from "../api/quiz";
import type { CreateQuizRequest, Quiz } from "../types/quiz";
import {updateQuiz }from "../api/quiz"
import QuizForm from "../components/QuizForm";
const EditQuiz = () => {
  const { id } = useParams();
  const [quiz, setQuiz] = useState<Quiz | null>(null); // Use proper type instead of any
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  useEffect(() => {
    const quizId = Number(id)
    getQuizbyId(quizId).then(res => {
      setQuiz(res.data)
  }).catch(err => setError(err.message));
  }, [id]);

  const handleUpdate = async (data: CreateQuizRequest) => {
    if(!id){
      console.error("No ID found in URL");
      return;
    } else{
    await updateQuiz(id, data);
    navigate("/dashboard");
  }
  };
  if (error) return <p>Error: {error}</p>;
  if (!quiz) return <p>Loading...</p>;

  return (
    <div className="main-container">
      <h1>Edit Quiz</h1>
      <QuizForm 
  submitLabel="Update Quiz"
  onSubmit={handleUpdate}
  initialData={{
    title: quiz.title,
    description: quiz.description,
    
    
    assignedId: quiz.assignedId, 

    // We still map the questions because of the object vs string difference
    questions: quiz.questions.map((q) => ({
      questionText: q.questionText,
      correctOption: q.correctOption,
      options: q.options.map((opt) => opt.text) 
    }))
  }} 
/>
    </div>
  );
};


export default EditQuiz;



















/*
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { mockQuizzes } from "../api/mock";
import type { QuestionInput, CreateQuizRequest } from "../types/quiz";
//import { updateQuiz } from "../api/quiz"; // later backend call

const EditQuiz = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const quiz = mockQuizzes.find((q) => q.id === Number(id));

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [questions, setQuestions] = useState<QuestionInput[]>([]);

  // -----------------------------
  // LOAD QUIZ INTO FORM
  // -----------------------------
  useEffect(() => {
  if (!quiz) return;

  setTitle(quiz.title);
  setDescription(quiz.description);

  setQuestions(
    quiz.questions.map((q) => ({
      questionText: q.questionText,
      options: q.options.map((o: any) => o.text ?? o),
      correctOption: q.correctOption,
    }))
  );
}, [quiz]);

  // -----------------------------
  // SAME UPDATE LOGIC AS CREATE
  // -----------------------------
  const updateQuestionText = (index: number, value: string) => {
    const updated = [...questions];
    updated[index].questionText = value;
    setQuestions(updated);
  };

  const updateOption = (
    qIndex: number,
    optIndex: number,
    value: string
  ) => {
    const updated = [...questions];
    updated[qIndex].options[optIndex] = value;
    setQuestions(updated);
  };

  const setCorrectAnswer = (qIndex: number, optIndex: number) => {
    const updated = [...questions];
    updated[qIndex].correctOption = optIndex;
    setQuestions(updated);
  };

  // -----------------------------
  // UPDATE QUIZ (NOT CREATE)
  // -----------------------------
  const handleUpdate = async () => {
    const payload: CreateQuizRequest = {
      title,
      description,
      questions,
      assignedId: [],
    };

    console.log("Updating quiz:", payload);

    // later backend:
    // await updateQuiz(Number(id), payload);

    navigate("/dashboard");
  };

  // -----------------------------
  // SAFETY CHECK
  // -----------------------------
  if (!quiz) return <h1>Quiz not found</h1>;

  // -----------------------------
  // UI (same as CreateQuiz)
  // -----------------------------
  return (
    
    <div className="container">
        
      <h1>Edit Quiz</h1>

      {/* TITLE 
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      {/* DESCRIPTION 
      <input
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <hr />

      QUESTIONS 
      {questions.map((q, index) => (
        <div key={index}>
          <h3>Question {index + 1}</h3>

          <input
            value={q.questionText}
            onChange={(e) =>
              updateQuestionText(index, e.target.value)
            }
          />

          <br /><br />

          {q.options.map((opt, optIndex) => (
            <div key={optIndex}>
              <input
                value={opt}
                onChange={(e) =>
                  updateOption(index, optIndex, e.target.value)
                }
              />

              <input
                type="radio"
                checked={q.correctOption === optIndex}
                onChange={() =>
                  setCorrectAnswer(index, optIndex)
                }
              />
              Correct
            </div>
          ))}
        </div>
      ))}

      <hr />

      
      <button onClick={() => navigate(-1)}>Back</button>

      <button onClick={handleUpdate}>
        Save Changes
      </button>
    </div>
  );
};*/

//export default EditQuiz;