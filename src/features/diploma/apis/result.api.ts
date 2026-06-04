import { responses } from "@/features/auth/constants/response.constant";
import { HEADERS } from "@/shared/constants/api.constant";
import { getToken } from "next-auth/jwt";
import { getResultProps, Result } from "../types/exam";
import { ApiResponce } from "@/shared/types/api";

export default async function getResult({req,answers}:getResultProps){
    const token =await getToken({req})
    if(!token) return responses.unauthorized
    const response= await fetch(`${process.env.NEXT_PUBLIC_API}/api/submissions`,{
        method:'POST',
        headers:{
            ...HEADERS.jsonBody,
            ...HEADERS.authorization(token?.token)
        },
        body:JSON.stringify(answers)
    });
    const payload:ApiResponce<Result>=await response.json()
    console.log(answers)
    return payload;
}