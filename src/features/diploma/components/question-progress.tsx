import { QuestionsProgressProps } from "../types/exam";
import { ProgressWithLabel } from "./progress";
import { Flat } from '@alptugidin/react-circular-progress-bar';

export  default function  QuestionProgress({min,sec,percentage,progressNumber,answered,totalQuestions,examState}:QuestionsProgressProps){
    return(
        <div className="flex h-16">
            <ProgressWithLabel progressNumber={progressNumber} answered={answered} totalQuestions={totalQuestions} />
            {examState==="Questions"?
            <div className="relative  border-l ml-6 pl-6 border-gray-20 flex items-center">
                    <div className=" -scale-x-100 w-16 ">
                        <Flat
                            progress={percentage}
                            showMiniCircle={false}
                            showValue={false}
                            sx={{
                                strokeColor: "#155DFC",    
                                bgStrokeColor: "#DBEAFE",    
                                barWidth: 10,
                                shape: "full",
                                // boxShadow: "none",
                                strokeLinecap: 'butt',

                            }}
                        />
                    </div>
                    <p className="text-black text-xsm font-normal absolute   top-1/2 left-2/4   -translate-y-1/2 ">{`${min}:${sec}`}</p>
            </div>:""
            }
        </div>
    )
}