
//for teacher
export interface CreateQuizRequest {
    //id: number?
    title: string;
    description: string;
    questions: QuestionInput[];
    assignedId: number[];
}

export interface QuestionInput {
    questionText: string;
    options: string[];
    correctOption: number;
}

export interface OptionInput{
    text: string;
}

//response
export type Quiz = {
    id: number,
    title: string,
    description: string,
    questions: Question[]
    assignedId:number[]
}
export type Question = {
    id: number,
    quizId: number,
    questionText: string,
    options: Option[]
    correctOption:number
}

export type Option = {
    id: number,
    questionId: number,
    text: string
}


