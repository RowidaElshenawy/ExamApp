
import { ApiResponce } from "@/shared/types/api";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { IExamQuestions } from "../types/exam";

export function useExam(){
    const paramsResult=useParams()
    const examId=paramsResult.examId
    // console.log(examId,"examiddddddd",typeof(examId))
    return useQuery({
        queryKey:['exam',examId],
        enabled:!!examId,
        queryFn:async()=>{
            const response=await fetch(`/api/exam/${examId}`)
            // console.log(`/api/exam/${examId}`)
            const data:ApiResponce<IExamQuestions>= await response.json()
            // console.log(data,"daatqqq")
            if(!data.status)throw new Error(data.message);
            return data
        }
    })
}