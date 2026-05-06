//for quiz creating and editing

//put request for updating


//post request for creating 

import type { CreateAttemptRequest, QuizHistory } from "../types/history.ts";
import type { CreateQuizRequest, Quiz } from "../types/quiz.js";
//import type { Question } from "../types/quiz.js";
import api from "./axios.ts";

export const getQuizzes = async (): Promise<{ data: Quiz[] }> => {
  const res = await api.get(`/api/quizzes`);
  return res.data;
};
export const getQuizbyId =  async (id: number): Promise<{ data: Quiz}> => {
  const res = await api.get(`/api/quizzes/${id}`);
  return res.data;
};

/*export const getQuizzesforStudent = async (id: string): Promise<{data: Quiz[]}> =>{
  const res = await api.get(`/students/me/quizzes`, id);
}
*/
export const createNewQuiz = async (
  // name: string
 payload: CreateQuizRequest
): Promise<{ data: boolean }> => {
  const res = await api.post(`/api/quizzes`, payload);//enter quiz stuff
  return res.data;
};

export const removeQuiz = async (
  id: number,
): Promise<{ data: boolean }> => {
  const res = await api.delete(`/api/quizzes/${id}`);
  return res.data;
};

export const updateQuiz = async(
  id: string | number,
  payload: CreateQuizRequest
): Promise <{ data: boolean }> =>{
const res = await api.put(`/api/quizzes/${id}`, payload)

return res.data;
};

//will let me see students to assign quizzes to
export const getStudents = async() =>{
  const res = await api.get(`/api/students`)
  return res.data;
}

export const getQuizbyStudent = async() =>{
  const res = await api.get(`/api/students/me/quizzes`); //backend gets the id through req
  return res.data;
}

export const createAttempt = async(id: number,payload: CreateAttemptRequest): Promise<{data: boolean} >=>{
  const res = await api.post(`/api/quizzes/${id}/attempts`, payload)
  return res.data;
}

export const getHistorybyStudent = async()=>{ //: Promise<{data: QuizHistory}>  //I guess putting this in here will confuse line 21 in history.ts
  const res = await api.get(`/api/students/me/attempts`);
  return res.data;
}

export const getAllHistory = async(): Promise<{data: QuizHistory[]}> =>{
  const res = await api.get(`/api/quizzes/scores`);
  return res.data;
}