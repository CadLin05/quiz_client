//for quiz creating and editing

//put request for updating


//post request for creating 

import type { CreateQuizRequest, Quiz } from "../types/quiz.js";
import type { Question } from "../types/quiz.js";
import api from "./Axios.js";

export const getQuizzes = async (): Promise<{ data: Quiz[] }> => {
  const res = await api.get(`/quiz`);
  return res.data;
};
export const getQuizbyId =  async (id: string): Promise<{ data: Quiz}> => {
  const res = await api.get(`/quiz/${id}`);
  return res.data;
};

export const createNewQuiz = async (
  // name: string
 payload: CreateQuizRequest
): Promise<{ data: boolean }> => {
  const res = await api.post(`/quiz/create`, payload);//enter quiz stuff
  return res.data;
};

export const removeDepartment = async (
  id: number,
): Promise<{ data: boolean }> => {
  const res = await api.delete(`/quiz/${id}`);
  return res.data;
};
export const updateQuiz = async(
  id: 
)