import { FolderSearch, RotateCcw } from "lucide-react";
import DiplomaButton from "./diploma-button";
import { Flat } from '@alptugidin/react-circular-progress-bar';
import { ScrollArea, ScrollBar } from "@/shared/components/ui/scroll-area"
import { RadioGroupFieldset } from "./radio-group";
import useResult from "../hooks/use-result";
import { analytic, ResultProps } from "../types/exam";
import useExamTime from "../hooks/use-exam-time";
export default function Result({data,examId,setExamState,setAnswers,resetQuestions,resetTime}:ResultProps){
    const percentage=(data?.submission.correctAnswers / data?.submission.totalQuestions )*100
    const handleRestart=()=>{
        setAnswers([])
        console.log("hello")
        resetQuestions()
        resetTime()
        setExamState("Questions")
    }
    return(
        <>
            <h2 className="text-blue-600 text-2xl font-semibold pt-6 mb-4">Results:</h2>
            <div className="flex gap-4 lg:h-128.5 flex-col lg:flex-row ">
                <div className="lg:max-w-65 bg-blue-50 border border-blue-200 p-9 flex items-center justify-center">
                    <div className=" flex flex-col gap-6 items-center">
                        <div className=" -scale-x-100 w-51 h-51">
                            <Flat
                                progress={percentage}
                                showMiniCircle={false}
                                showValue={false}
                                sx={{
                                    strokeColor: "#00BC7D",    
                                    bgStrokeColor: "#EF4444",    
                                    barWidth: 10,
                                    shape: "full",
                                    // boxShadow: "none",
                                    strokeLinecap: 'butt',
    
                                }}
                            />
                        </div>
                        <div className="flex flex-col gap-2.5 h-16.5 p-2.5">
                            <p className="text-black text-sm font-medium flex gap-2.5 items-center"><span className="h-4 w-4 bg-emerald-500 block"></span>Correct: {data?.submission.correctAnswers}</p>
                            <p className="text-black text-sm font-medium flex gap-2.5 items-center"><span className="h-4 w-4 bg-red-500 block"></span>Incorrect: {data?.submission.wrongAnswers}</p>
                        </div>
                    </div>
                </div>
                <div className="grow">
                    <ScrollArea className="h-128.5  border p-1.5 border-blue-200 border-dashed ">
                       {data?.analytics.filter((e:analytic) => !e.isCorrect).map(e=>(
                            <RadioGroupFieldset key={e.questionId} mode="result" questionText={e.questionText} correctAnswer={e.correctAnswer} selectedAnswer={e.selectedAnswer}/>
                       ))}
                       
                    </ScrollArea>
                </div>
            </div>
            <div className="text-sm font-medium flex justify-center  gap-4 pt-6">
                <DiplomaButton  className="bg-gray-200  text-gray-800" title="Restart"  handle={()=>handleRestart()} icon={<RotateCcw size={18}/>}/>
                <DiplomaButton className="bg-blue-600 text-white" title="Explore" icon={<FolderSearch size={18} />}/>
            </div>

        </>
    )
}