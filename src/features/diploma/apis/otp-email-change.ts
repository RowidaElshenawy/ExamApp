import { responses } from "@/features/auth/constants/response.constant";
import { HEADERS } from "@/shared/constants/api.constant";
import { getToken } from "next-auth/jwt";
import { NextRequest } from "next/server";
import { getOtpEmailChangeProps, TOtpNewEmailChange } from "../types/change-email";
import { ApiResponce } from "@/shared/types/api";

export default async function getOtpEmailChange({req,otpNewEmail}:getOtpEmailChangeProps){
    console.log(otpNewEmail,"otpnema~")
    const token =await getToken({req})
    if(!token) return responses.unauthorized
    const response=await fetch(`${process.env.NEXT_PUBLIC_API}/api/users/email/confirm`,{
        method:'POST',
        headers:{
            ...HEADERS.jsonBody,
            ...HEADERS.authorization(token?.token)
        },
        body:JSON.stringify(otpNewEmail)

    });
    const payload:ApiResponce<TOtpNewEmailChange>=await response.json()
    return payload;
}