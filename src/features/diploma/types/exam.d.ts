import { IDocumentFields } from "@/shared/types/api";
import { NextRequest } from "next/server";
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
    currentQuestion?:Question;
    answers?:Answers;
    setAnswers?:React.Dispatch<React.SetStateAction<Answers>>;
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
export type AnswersSentToBE = {
    examId: string;
    answers: Answers;
    startedAt: string | null;
};
export type QuestionsProps={
    currentQuestion:Question;
    disabledPrevButton:boolean;
    disabledNextButton:boolean;
    prevQuestion:()=>void;
    nextQuestion:()=>void;
    percentage:number;
    answers:Answers;
    setAnswers:React.Dispatch<React.SetStateAction<Answers>>;
    result:(answersSentToBE:AnswersSentToBE)=>void;
    answersSentToBE:AnswersSentToBE;
    setExamState:(examState:ExamState)=>void;
    min: string;
    sec: number;
    totalQuestions: number;
    answered: number;
    progressNumber: number;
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
        startedAt: string|null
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
export type Result = {
    submission: {
        id: string;
        userId: string;
        examId: string;
        examTitle: string;
        exam: {
            id: string;
            title: string;
            duration: number;
        };
        score: number;
        totalQuestions: number;
        correctAnswers: number;
        wrongAnswers: number;
        startedAt: string;
        submittedAt: string;
        createdAt: string;
        updatedAt: string;
    };
    analytics: analytic[];
};
export type ResultProps={
    data:Result;
    // data:{
    //     submission: {
    //     id: string,
    //     examId: string,
    //     examTitle: string,
    //     score: number;
    //     totalQuestions: number;
    //     correctAnswers: number;
    //     wrongAnswers: number;
    //     submittedAt:string;
    //     },
    //     analytics:analytic[],
    // };
    examId:string;
    setExamState:(examState:ExamState)=>void;
    setAnswers: React.Dispatch<React.SetStateAction<Answers>>;
    resetQuestions:()=>void;
    resetTime:()=>void;
}
