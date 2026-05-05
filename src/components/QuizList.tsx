//import type { Quiz } from "../types/quiz";
import type { user } from "../types/user";
import QuizCard from "./QuizCard";
import { mockQuizzes } from "../api/mock";
import { mockAssignments } from "../api/mock";
type Props = {
    //quizzes: Quiz[];
    userId: user["id"]
    role: user["role"];
}
export const QuizList =({ role, userId }: Props) =>{
    const visibleQuizzes =
    role === "student"
      ? mockQuizzes.filter((q) =>
          mockAssignments.some(
            (a) => a.userId === userId && a.quizId === q.id
          )
        )
      : mockQuizzes;
    return (
    <div>
      {visibleQuizzes.map((quiz) => (
        <QuizCard key={quiz.id} quiz={quiz} role={role} />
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