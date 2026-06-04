'use client'
import { useQuery } from "@tanstack/react-query";
import { useDiplomaList } from "../hooks/use-diploma-list";
import DiplomaItem from "./diploma-item";
import InfiniteScroll from "react-infinite-scroll-component";
import { useMemo } from "react";
import EndMessage from "@/shared/components/custom-ui/end-message";
import { ChevronDown } from "lucide-react";

export default function DiplomaList(){
    //Queries
    const {data:diplomaPages,isLoading,error,fetchNextPage,hasNextPage}=useDiplomaList()
    //variables
    const allDiplomas=useMemo(()=>diplomaPages?.pages.flatMap((page)=>page.payload.data)||[],[diplomaPages])
    if(isLoading)return <div>loading......</div>
    if(error)return<div>Error:{error.message}</div>
    // console.log(diplomaPages,"dp",allDiplomas.length)
    return(
        <InfiniteScroll
        dataLength={allDiplomas.length}      
        next={fetchNextPage}        
        hasMore={hasNextPage}           
        loader={<p className="text-center text-gray-600 text-md font-normal">Loading more diplomas...</p>} 
        endMessage={<EndMessage message="End of list"/>} 
        >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 ">
                {isLoading?<p>Loading..........</p>:
                allDiplomas.map((diploma)=>(
                <DiplomaItem key={diploma.id} diploma={diploma}/>
                ))}
                {hasNextPage&&<p className="  text-base text-gray-600 text-md font-normal flex flex-col items-center gap-2.5">Scroll to view more <ChevronDown size={20} /></p>}
            </div>
        </InfiniteScroll>
    )
}