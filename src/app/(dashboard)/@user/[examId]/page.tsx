'use client'
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Questions from "@/features/diploma/components/questions";
import useQuestionNavigation from "@/features/diploma/hooks/use-question-navigation";
import useExamTime from "@/features/diploma/hooks/use-exam-time";
import { Answers } from "@/features/diploma/types/exam";
import QuestionProgress from "@/features/diploma/components/question-progress";
import Result from "@/features/diploma/components/result";
import useResult from "@/features/diploma/hooks/use-result";
export default function QuestionsPage(){
    const[answers,setAnswers]=useState<Answers>([]);
    // console.log(answers,"answersssss")
    const [examState,setExamState]=useState<"Questions"|"Result">("Questions")
    const{resetQuestions,isLoading,error,questions,totalQuestions,answered,currentQuestion,disabledPrevButton,disabledNextButton,progressNumber,prevQuestion,nextQuestion}= useQuestionNavigation()
    const{min,sec,percentage,timeLeft,startAt,resetTime}=useExamTime()
    const paramsResult=useParams<{examId:string}>();
    const examId=paramsResult.examId;
    const answersSentToBE={
        examId,
        answers,
        startedAt:startAt,
    }
    const {mutate:result,data,isPending}=useResult({examId})
    useEffect(()=>{
        if(timeLeft===0){
            result(answersSentToBE)
            setExamState("Result")
        }
    },[timeLeft])
    return(
        <>
            {/* <Heading icon={<BookOpenCheck size={40} />} title={`${examTitle} Questions`}/> */}
            {/* questions */}
            <div className="bg-white p-6 flex flex-col gap-1.5">
                <QuestionProgress min={min}  sec={sec} percentage={percentage}  progressNumber={progressNumber} answered={answered} totalQuestions={totalQuestions} examState={examState}/>
               {isLoading?<p>Loading...</p>:error?<p>Error:{error.message}</p>:!questions?.length?<p>No questions</p>:examState==="Questions" ? 
                    // Questions
                    <Questions answers={answers} setAnswers={setAnswers} min={min} sec={sec} totalQuestions={totalQuestions} answered={answered}  currentQuestion={currentQuestion} disabledPrevButton={disabledPrevButton} disabledNextButton={disabledNextButton} progressNumber={progressNumber} prevQuestion={prevQuestion} nextQuestion={nextQuestion} percentage={percentage} result={result} answersSentToBE={answersSentToBE} setExamState={setExamState}/>:
                     // Result
                      data?.status === true ? (
                       <Result data={data?.payload} setExamState={setExamState} examId={examId} setAnswers={setAnswers} resetQuestions={resetQuestions} resetTime={resetTime}/> 
                    ) : isPending ? (
                        <p>Calculating result...</p>
                    ) : (
                        <p>Could not load result.</p>
                    )}
            </div>
        </>
    )
}