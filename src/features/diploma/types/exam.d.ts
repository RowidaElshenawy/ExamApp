import { IDocumentFields } from "@/shared/types/api";
import { number } from "zod";
export type Answers={
    // examId: string;
    // answers: {
        questionId:string;
        answerId: string;
    // }[];
    // startedAt:string;
}[]
export type Question={
    id:string;
        text:string;
        examId:string;
        answers:{
            id:string;
            text:string;
    }[]
}
export interface IExamQuestions extends IDocumentFields{
    questions: Question[]
}
export type ProgressWithLabelProps={
    progressNumber:number;
    totalQuestions:number;
    answered:number;
}
export type RadioGroupFieldsetProps={
    currentQuestion:Question;
    answers:Answers;
    setAnswers:(answers:Answers)=>void;
}
export type QuestionsProps={
    currentQuestion:Question;
    disabledPrevButton:boolean;
    disabledNextButton:boolean;
    prevQuestion:()=>void;
    nextQuestion:()=>void;
    percentage:number;
    answers:Answers;
    setAnswers:(answers:Answers)=>void;
}

export type QuestionsProgressProps={
    min:string;
    sec:number;
    percentage:number;
    progressNumber:number;
    answered:number;
    totalQuestions:number;
}