//register
'use server'

import { HEADERS } from "@/shared/constants/api.constant"
import { LoginResponse, profileSchemaFields, registerActionProps } from "../types/auth"
import { ApiResponce } from "@/shared/types/api";
import { cookies } from "next/headers";

export  const  registerAction =async(fields:registerActionProps)=>{
    const response =await fetch(`${process.env.NEXT_PUBLIC_API}/api/auth/register`,{
        method:'POST',
        body:JSON.stringify(fields),
        headers:{
            ...HEADERS.jsonBody
        },
    });
    const payload:ApiResponce<LoginResponse>=await response.json()
    if(payload.status && payload.payload?.token){
        const cookiesStore=await cookies();
        cookiesStore.set('token',payload.payload.token,{
            httpOnly:true,
            sameSite:'lax',
            expires:new Date (Date.now() + 1000*60*60*24*7)
            
        })
        return{user:payload.payload.user}
    }
    if(!payload.status){
        return {status:payload.status , message:payload.message,errors:payload.errors}
    }
    // return{status:payload.status , message:payload.message,errors:payload.e}
    // return payload
}