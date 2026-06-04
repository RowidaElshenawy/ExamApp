import { responses } from "@/features/auth/constants/response.constant";
import { HEADERS } from "@/shared/constants/api.constant";
import { ApiResponce } from "@/shared/types/api";
import { getToken } from "next-auth/jwt";
import { NextRequest } from "next/server";

export default async function changeEmail({req,newEmail}:{req:NextRequest,newEmail:string}){
    const token =await getToken({req})
    if(!token) return responses.unauthorized
    console.log(newEmail,"neew")
    const response=await fetch(`${process.env.NEXT_PUBLIC_API}/api/users/email/request`,{
        method:'POST',
        headers:{
             ...HEADERS.jsonBody,
            ...HEADERS.authorization(token?.token)
        },
        body:JSON.stringify(newEmail)
    });
    const payload:ApiResponce<void>=await response.json()
    return payload
}