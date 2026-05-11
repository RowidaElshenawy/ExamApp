// import 'server-only'
import { ApiResponce } from '@/shared/types/api';
import { HEADERS } from './../../../shared/constants/api.constant';
import { LoginFields, LoginResponse, RegisterFields, VerifyOtpFields, verifyOtpReq } from '../types/auth';
import { API } from './../../../shared/lib/constants/api.constat';
// login
export const login=async(LoginFields:LoginFields)=>{
    const response=await fetch(`${process.env.NEXT_PUBLIC_API}/api/auth/login`,{
        method:'POST',
        body:JSON.stringify(LoginFields),
        headers:{
            ...HEADERS.jsonBody
        },
    })
    const payload:ApiResponce<LoginResponse>=await response.json()
    return payload
}
// register
export const register=async(RegisterFields:RegisterFields)=>{
    const response=await fetch(`${process.env.NEXT_PUBLIC_API}/api/auth/send-email-verification`,{
        method:'POST',
        body:JSON.stringify(RegisterFields),
        headers:{
            ...HEADERS.jsonBody
        },
    })
    const payload:ApiResponce<void>=await response.json()
    return payload
}

//verifyotp
export const verifyOtp=async(VerifyOtpFields:verifyOtpReq)=>{
    const response=await fetch(`${process.env.NEXT_PUBLIC_API}/api/auth/confirm-email-verification`,{
        method:'POST',
        body:JSON.stringify(VerifyOtpFields),
        headers:{
            ...HEADERS.jsonBody
        },
    })
    const payload:ApiResponce<void>=await response.json()
    return payload
}
