'use client'

import InfiniteScroll from "react-infinite-scroll-component"
import useExams from "../hooks/use-exams"
import EndMessage from "@/shared/components/custom-ui/end-message"
import { useEffect, useMemo } from "react"
import ExamItem from "./exam-item"
import { IExamsListProps } from "../types/exams"

export default function ExamsList({setDiplomaTitle}:IExamsListProps){
    const{data:exams,isLoading,error,fetchNextPage,hasNextPage}=useExams()
    const allExams=useMemo(()=>exams?.pages.flatMap((exam)=>exam.payload.data)||[],[exams])
    useEffect(()=>{
        if(allExams.length>0){
            setDiplomaTitle(allExams[0].diploma.title)
        }
    },[allExams,setDiplomaTitle])
    // console.log(exams,error,"r")
    return(
        <>
        <InfiniteScroll
            className="bg-white p-6"
            dataLength={allExams.length}      
            next={fetchNextPage}        
            hasMore={hasNextPage}           
            loader={<p className="text-center text-gray-600 text-md font-normal">Loading more Exams...</p>} 
            endMessage={<EndMessage message="End of list"/>} 
            >
            <div className="grid grid-cols-1 gap-4">
                {isLoading?<p>Loading..........</p>:
                allExams.map((exam)=>(
                <ExamItem key={exam.id} exam={exam} />
                ))}
            </div>
        </InfiniteScroll>
        {error&&<p>{error.message}</p>}
        </>
    )
}