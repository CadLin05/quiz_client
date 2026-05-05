export interface QuizHistory {
  id: number; 
  // not sending user_id
  quiz_id: number;// used to beresult: "Win" | "Loss";
  student_id: number; //maybe should have like a name or something?
  score: number;
  attempt: number;
}

export type CreateHistoryRequest = {
  quizId: number;
  userId: number;
  answers: {
    questionId: number;
    selectedOptionId: number;
  }[];
};