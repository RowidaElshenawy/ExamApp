import { responses } from "@/features/auth/constants/response.constant";
import { HEADERS } from "@/shared/constants/api.constant";
import { ApiResponce } from "@/shared/types/api";
import { getToken } from "next-auth/jwt";
import { NextRequest } from "next/server";
import { IExamQuestions } from "../types/exam";

export default async function getExamById(req:NextRequest,{params}:{params:{examId:string}}){
    const paramsResult= await params
    const examId=paramsResult.examId
    // console.log(examId,"hhhhhhhhhh")
    const token =await getToken({req})
    if(!token) return responses.unauthorized
    const response=await fetch(`${process.env.NEXT_PUBLIC_API}/api/questions/exam/${examId}`,{
        method:'GET',
        headers:{
            ...HEADERS.authorization(token?.token)
        }
    })
    const payload:ApiResponce<IExamQuestions>=await response.json()
    // console.log(payload,"pppp","exam",examId)
    return payload
}