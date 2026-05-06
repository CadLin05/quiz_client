export interface QuizHistory {
  id: number; 
  quiz_Id: number;
  student_Id: number; 

  //added on
  title: string;
  username: string;

  score: number;
  attempts: number;
}
//response type /\

//request type
export type CreateAttemptRequest = {
  quizId: number;
  userId: number;
  answers: {
    questionId: number;
    selectedOptionId: number;
  }[];
};