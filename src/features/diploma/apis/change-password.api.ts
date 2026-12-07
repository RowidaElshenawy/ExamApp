import { responses } from "@/features/auth/constants/response.constant";
import { HEADERS } from "@/shared/constants/api.constant";
import { getToken } from "next-auth/jwt";
import { NextRequest } from "next/server";
import { changePasswordProps } from "../types/change-email";
import { ApiResponce } from "@/shared/types/api";

export default async function ChangePassword({req,fields}:changePasswordProps){
    const token=await getToken({req})
    if(!token) return responses.unauthorized
    console.log("REQ:", req);
    const response=await fetch(`${process.env.NEXT_PUBLIC_API}/api/users/change-password`,{
        method:'POST',
        headers:{
            ...HEADERS.jsonBody,
            ...HEADERS.authorization(token?.token)
        },
        body:JSON.stringify(fields)
    })
    const payload:ApiResponce<void>=await response.json()
    return payload
}