import { IDocumentFields } from "@/shared/types/api";
import { NextRequest } from "next/server";
import { number } from "zod";
export type Answers={
        questionId:string;
        answerId: string;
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
    mode:"result"|"questions";
    correctAnswer?:{
        id:string;
        text:string;
    };
    selectedAnswer?:{
        id:string;
        text:string;
    }|null;
    questionText?:string;
}
export type ExamState="Questions"|"Result";
export type QuestionsProps={
    currentQuestion:Question;
    disabledPrevButton:boolean;
    disabledNextButton:boolean;
    prevQuestion:()=>void;
    nextQuestion:()=>void;
    percentage:number;
    answers:Answers;
    setAnswers:(answers:Answers)=>void;
    result:(answersSentToBE:answersSentToBE)=>void;
    answersSentToBE:{
        examId:string;
        answers:Answers;
        startedAt:string;
    };
    setExamState:(examState:ExamState)=>Void;
}

export type QuestionsProgressProps={
    min:string;
    sec:number;
    percentage:number;
    progressNumber:number;
    answered:number;
    totalQuestions:number;
    examState:ExamState
}

export type getResultProps={
    req:NextRequest;
    answers:{
        examId: string,
        answers:{
            questionId:string,
            answerId:string
        }[],
        startedAt: string
    }
}
export type analytic={
        questionId: string;
        questionText: string;
        selectedAnswer: {
            id: string;
            text: string;
        }|null;
        isCorrect: boolean;
        correctAnswer: {
            id: string;
            text: string;
        }
}
export type ResultProps={
    data:{
        submission: {
        id: string,
        examId: string,
        examTitle: string,
        score: number;
        totalQuestions: number;
        correctAnswers: number;
        wrongAnswers: number;
        submittedAt:string;
        },
        analytics:analytic[],
    };
    examId:string;
    setExamState:(examState:ExamState)=>void;
    setAnswers:(answers:Answers)=>void;
    resetQuestions:()=>void;
    resetTime:()=>void;
}


