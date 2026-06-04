import { RadioGroupFieldset } from "./radio-group";
import { QuestionsProps } from "../types/exam";
import { ChevronLeft, ChevronRight } from "lucide-react";
import DiplomaButton from "./diploma-button";

export default function Questions({answers,setAnswers,currentQuestion,disabledPrevButton,disabledNextButton,prevQuestion,nextQuestion,result,answersSentToBE,setExamState}:QuestionsProps){
//    console.log(currentQuestion,'currentQuestion')
    const handleSubmit= ()=>{
        console.log(answersSentToBE)
        result(answersSentToBE)
        setExamState("Result")
    };
    return(
        <>
            <RadioGroupFieldset mode="questions" currentQuestion={currentQuestion} answers={answers} setAnswers={setAnswers}/>
            <div className="text-sm font-medium flex justify-center  gap-4 pt-6">
                {/* <button onClick={()=>prevQuestion()} disabled={disabledPrevButton}  className={`${disabledPrevButton ? "bg-gray-200 text-gray-400" : "bg-blue-600 text-white" } cursor-pointer  flex justify-center items-center gap-2.5 h-11.5 w-full`} ><ChevronLeft size={18} />Previous</button> */}
                <DiplomaButton handle={()=>prevQuestion()} disabled={disabledPrevButton} className={`${disabledPrevButton ? "bg-gray-200 text-gray-400" : "bg-blue-600 text-white" }`}  title="Previous" icon={<ChevronLeft size={18} />}/>
                {disabledNextButton ?
                    // <button  className= " bg-blue-600 text-white cursor-pointer flex justify-center items-center gap-2.5 h-11.5 w-full">Submit</button>
                    <DiplomaButton className="bg-blue-600 text-white" title="Submit" handle={()=>handleSubmit()}/>
                    // :<button onClick={()=>nextQuestion()} disabled={disabledNextButton}  className={`${disabledNextButton ? "bg-gray-200 text-gray-400" : " bg-blue-600 text-white"} cursor-pointer flex justify-center items-center gap-2.5 h-11.5 w-full`}>Next <ChevronRight size={18} /></button>
                    :<DiplomaButton handle={()=>nextQuestion()} disabled={disabledNextButton} className={`${disabledNextButton ? "bg-gray-200 text-gray-400" : " bg-blue-600 text-white"}`} title="Next" icon={<ChevronRight size={18} />}/>
                }
            </div>
        </>
    )
}