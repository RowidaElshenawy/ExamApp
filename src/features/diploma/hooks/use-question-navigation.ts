import { useEffect, useState } from "react";
import { Question } from "../types/exam";
import { useExam } from "./use-exam";

export default function useQuestionNavigation(){
    const {data:allQuestions,isLoading,error}=useExam()
    const questions=allQuestions?.payload.questions||[]
    // console.log(questions,"fromuseqnav")
      //variables
        const [currentIndex,setCurrentIndex]=useState(0);
        const currentQuestion=questions?.[currentIndex];
        const disabledPrevButton=currentIndex<=0
        const disabledNextButton=questions && (currentIndex >= questions.length - 1)
        const answered=currentIndex+1
        const totalQuestions=questions?.length
        const progressNumber=(answered/totalQuestions)*100
        //prevButtonFunction
        const prevQuestion=()=>{
            if(currentIndex>0){
                setCurrentIndex((prev)=>prev-1)
            }
        }
        //nextButtonFunction
        const nextQuestion=()=>{
            if(questions && (currentIndex < questions.length - 1)){
                setCurrentIndex((prev)=>prev+1)
            }
        }
        const resetQuestions = () => {
            setCurrentIndex(0)
        }
        useEffect(()=>{
            // console.log(questions,"ue")
        },[questions])
        return{resetQuestions,questions,totalQuestions,answered,currentQuestion,disabledPrevButton,disabledNextButton,progressNumber,prevQuestion,nextQuestion,isLoading,error}
}




// {
//   "examId": "26642b92-cda8-4118-b8bb-3177ead019cd",
//   "answers": [
//     {
//       "questionId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
//       "answerId": "3fa85f64-5717-4562-b3fc-2c963f66afa6"
//     }
//   ],
//   "
// }startedAt": "2026-05-06T21:58:42.183Z"