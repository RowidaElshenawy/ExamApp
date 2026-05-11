import { HEADERS } from "@/shared/constants/api.constant"
import { ResetPasswordReq } from '@/features/auth/types/auth';
import { ApiResponce } from "@/shared/types/api";


export const resetPassword=async(ResetPasswordField:ResetPasswordReq)=>{
    const response =await fetch(`${process.env.NEXT_PUBLIC_API}/api/auth/reset-password`,{
        method:'POST',
        body:JSON.stringify(ResetPasswordField),
        headers:{
            ...HEADERS.jsonBody
        },
    })
    const payload:ApiResponce<void> =await response.json();
    return payload
}