import { HEADERS } from "@/shared/constants/api.constant"
import { RegisterFields } from "../types/auth"
import { ApiResponce } from "@/shared/types/api";

export const forgotPassword=async(RegisterFields:RegisterFields)=>{
    const response =await fetch(`${process.env.NEXT_PUBLIC_API}/api/auth/forgot-password`,{
            method:'POST',
            body:JSON.stringify(RegisterFields),
            headers:{
                ...HEADERS.jsonBody
            },
        });
    const payload:ApiResponce<void>=await response.json()
    return payload
}