import { QuestionsProgressProps } from "../types/exam";
import { ProgressWithLabel } from "./progress";
import { Flat } from '@alptugidin/react-circular-progress-bar';

export  default function  QuestionProgress({min,sec,percentage,progressNumber,answered,totalQuestions}:QuestionsProgressProps){
    return(
        <div className="flex">
            <ProgressWithLabel progressNumber={progressNumber} answered={answered} totalQuestions={totalQuestions} />
            <div className="w-16 h-16 relative">
                    <div className=" -scale-x-100">
                        <Flat
                            progress={percentage}
                            showMiniCircle={false}
                            showValue={false}
                            sx={{
                                strokeColor: "#155DFC",    
                                bgStrokeColor: "#DBEAFE",    
                                barWidth: 10,
                                shape: "full",
                                boxShadow: "none",
                                strokeLinecap: 'cut',

                            }}
                        />
                    </div>
                    <p className="text-black text-xsm font-normal absolute  bottom-6 left-3 ">{`${min}:${sec}`}</p>
            </div>
        </div>
    )
}