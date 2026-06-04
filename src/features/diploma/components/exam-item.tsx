import Image from "next/image";
import { IExamItemProps } from "../types/exams";
import { CircleQuestionMark, MoveRight, Timer } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ExamItem({exam}:IExamItemProps){
    //navigation
    const router=useRouter()
    const[showMore,setShowMore]=useState(false)
    // console.log(exam.description.length)
    //function
    const handleStart=()=>{
        localStorage.setItem(`examTime-${exam.id}`, exam?.duration.toString())
        const StoredStartTime=localStorage.getItem(`examStartTime-${exam.id}`)
        if(!StoredStartTime){
            const startedAt=new Date().toISOString();
            localStorage.setItem(`examStartTime-${exam.id}`,startedAt)
        }
        router.push(`/${exam.id}`)
    }
    return(
        <article className="group relative bg-blue-50 p-4 flex gap-4">
            {/* image */}
           {exam.image && <div className="bg-blue-100 border border-blue-300 columns-2 w-100 h-100 flex justify-center items-center"> <Image src={exam.image} alt={exam.title} width={74} height={74}/></div>} 
            {/* content */}
            <div className="grow">
                <div className="flex justify-between pb-1.5">
                    <h2 className="text-blue-600 font-semibold text-xl ">{exam.title}</h2>
                    <div className="text-gray-800 text-sm font-normal flex ">
                        <span className="border-r  border-gray-300 flex pr-1.5 gap-1.5" ><CircleQuestionMark size={18} />{exam.questionsCount} Questions</span>
                        <span className="flex gap-1.5 pl-1.5"><Timer size={18}  />{exam.duration} minutes</span>
                    </div>
                </div>
                <p className={`font-normal text-sm ${showMore?"":"line-clamp-2"}`}>{exam.description}<span className="font-semibold text-sm text-gray-500 cursor-pointer" onClick={()=>setShowMore(!showMore)}>{showMore?"See Less":"....See More"}</span></p>
            </div>
            <button onClick={()=>handleStart()} className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 text-white text-sm text-normal w-102 h-7.5 py-1.5 px-4 absolute right-2.5 bottom-2.5 bg-blue-600 cursor-pointer" >START <MoveRight size={18} /></button>
        </article>
    )
}