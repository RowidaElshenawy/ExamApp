import { ApiResponce, IPaginatedResponse } from "@/shared/types/api";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { IDiploma } from "../types/diploma";
import { useSearchParams } from "next/navigation";
import { PAGINATION_LIMIT } from "@/shared/constants/api.constant";
import { DIPLOMA_KEYS } from "../apis/diploma.options";

export  function useDiplomaList(){
    //Navigation
    const searchParamsResult=useSearchParams();
    //variables
    const page=searchParamsResult.get('page')
    const limit=searchParamsResult.get('limit')
    //Queries
    return useInfiniteQuery({
        queryKey:DIPLOMA_KEYS.list(Number(page||1),Number(limit||12)),
        queryFn:async ({pageParam})=>{
            const url =new URL('/api/diploma',window.location.origin)
            if(pageParam) url.searchParams.set('page',pageParam.toString())
            if(limit) url.searchParams.set('limit',limit.toString())
            const response =await fetch(url);
            const data:ApiResponce<IPaginatedResponse<IDiploma>>=await response.json();
            if(!data.status)throw new Error(data.message);
            console.log(data)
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