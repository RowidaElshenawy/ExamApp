'use client'
import { ProgressWithLabel } from "@/features/diploma/components/progress";
import { RadioGroupFieldset } from "@/features/diploma/components/radio-group";
import { useExam } from "@/features/diploma/hooks/use-exam";
import { Button } from "@/shared/components/ui/button";
import { BookOpenCheck, ChevronLeft, ChevronRight, Heading } from "lucide-react";
import { useEffect, useState } from "react";
import { Flat } from "@alptugidin/react-circular-progress-bar";
import { useParams } from "next/navigation";
import useExams from "@/features/diploma/hooks/use-exams";
import { useDiplomaList } from "@/features/diploma/hooks/use-diploma-list";
import Questions from "@/features/diploma/components/questions";
import useQuestionNavigation from "@/features/diploma/hooks/use-question-navigation";
import useExamTime from "@/features/diploma/hooks/use-exam-time";
import { Answers } from "@/features/diploma/types/exam";
import QuestionProgress from "@/features/diploma/components/question-progress";
import Result from "@/features/diploma/components/result";
export default function QuestionsPage(){
    const[answers,setAnswers]=useState<Answers[]>([])
    const [examState,setExamState]=useState<"Questions"|"Result">("Questions")
    const{isLoading,error,questions,totalQuestions,answered,currentQuestion,disabledPrevButton,disabledNextButton,progressNumber,prevQuestion,nextQuestion}= useQuestionNavigation()
    const{min,sec,percentage,timeLeft}=useExamTime()
    return(
        <>
            {/* <Heading icon={<BookOpenCheck size={40} />} title={`${examTitle} Questions`}/> */}
            {/* questions */}
            <div className="bg-white p-6 flex flex-col gap-1.5">
                <QuestionProgress min={min}  sec={sec} percentage={percentage}  progressNumber={progressNumber} answered={answered} totalQuestions={totalQuestions}/>
                {/* Questios */}
               {/* {isLoading?<p>Loading...</p>:error?<p>Error:{error.message}</p>:!questions?.length?<p>No questions</p>:
                    <Questions answers={answers} setAnswers={setAnswers} min={min} sec={sec} totalQuestions={totalQuestions} answered={answered}  currentQuestion={currentQuestion} disabledPrevButton={disabledPrevButton} disabledNextButton={disabledNextButton} progressNumber={progressNumber} prevQuestion={prevQuestion} nextQuestion={nextQuestion} percentage={percentage}/>
                } */}
                {/* Result */}
                {/* {timeLeft===0} */}
                <Result/>
            </div>
        </>
    )
}