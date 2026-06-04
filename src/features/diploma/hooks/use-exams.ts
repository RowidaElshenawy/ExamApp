import { useInfiniteQuery } from "@tanstack/react-query";
import { useParams, useSearchParams } from "next/navigation";
import { IExams } from "../types/exams";
import { ApiResponce, IPaginatedResponse } from "@/shared/types/api";


export default function useExams(){
    //Navigation
    const searchParamsResult= useSearchParams();
    const paramsResult=useParams()
    //variables
    const limit= searchParamsResult.get('limit');
    const diplomaId=searchParamsResult.get('diplomaId')
    const page=searchParamsResult.get('page')
    const diplomaTitle=paramsResult.diplomaTitle
    // console.log(diplomaTitle)
    return useInfiniteQuery({
        queryKey:['exams-by-diploma-id',diplomaId,limit,page],
       queryFn:async ({pageParam})=>{
            const url =new URL('/api/exams',window.location.origin)
            if(pageParam) url.searchParams.set('page',pageParam.toString())
            if(limit) url.searchParams.set('limit',limit.toString())
            if(diplomaId) url.searchParams.set('diplomaId',diplomaId.toString())
            const response =await fetch(url);
            const data:ApiResponce<IPaginatedResponse<IExams>>=await response.json();
            if(!data.status)throw new Error(data.message);
            return data
        },
        initialPageParam:1,
        getNextPageParam:(LastPage)=>{
            if(LastPage.payload.metadata.page===LastPage.payload.metadata.totalPages){
                return undefined
            }
            return LastPage.payload.metadata.page+1
        }
    })
}