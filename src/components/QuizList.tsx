//import type { Quiz } from "../types/quiz";
import { useEffect, useState } from "react";
import type { user } from "../types/user";
import QuizCard from "./QuizCard";
import { getQuizbyId, getQuizbyStudent, getQuizzes, removeQuiz } from "../api/quiz";
import type { Quiz } from "../types/quiz";

type Props = {
    //quizzes: Quiz[];
    userId: user["id"]
    role: user["role"];
}

export const QuizList = ({ role, userId }: Props) => {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);

  useEffect(() => {
    const fetchQuizzes = async () => {
      let data;
      if (role === "student") {
         data = await getQuizbyStudent();
        
      } else {
         data = await getQuizzes();
        // teacher gets all
      }

      setQuizzes(data.data) 
    };

    fetchQuizzes();
  }, [role, userId]);

 const deleteQuiz = async(id:number) =>{ 
  const res = await removeQuiz(id);
   if (res.data) { 
      setQuizzes((prev) => prev.filter((q) => q.id !== id));
      
    }
    window.location.reload()
  };
  return (
    <div>
      {quizzes.map((quiz) => (
        <QuizCard key={quiz.id} quiz={quiz} role={role} onDelete ={deleteQuiz} />
      ))}
    </div>
  );

};
/*
export const QuizList =({ quizzes, role }: Props) =>{
    return quizzes.map((quiz)=> (
        <QuizCard key = {quiz.id} quiz = {quiz} role = {role} />
    ));

};   
*/