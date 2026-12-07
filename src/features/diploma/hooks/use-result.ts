import { HEADERS } from "@/shared/constants/api.constant";
import { ApiResponce } from "@/shared/types/api";
import { useMutation } from "@tanstack/react-query";
import { Result,Answers, AnswersSentToBE } from "../types/exam";

export default function  useResult({examId}:{examId:string|undefined}){
    return useMutation<ApiResponce<Result>, Error, AnswersSentToBE>({
        mutationFn:async(answersSentToBE)=>{
        const response = await fetch(`/api/exam/${examId}`, {
        method: 'POST',
        headers: {
             ...HEADERS.jsonBody
        },
        body: JSON.stringify(answersSentToBE),
        });
        const payload :ApiResponce<Result> = await response.json();
        if(!payload.status) throw new Error (payload.message);
        return payload
        },
        onSuccess:(data)=>{
            console.log(data,"resultttttttttttttttttttttttttttttttttt:(")
        },
        onError:(data)=>{
            console.log(data.message ,"errorResult")
        }
    })
}

