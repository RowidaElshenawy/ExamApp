//server action
// 'use server'
import { HEADERS } from "@/shared/constants/api.constant";
import getNextAuthToken from "@/shared/lib/utils/auth.util";
import { UpdateProfileFields, UpdateResponse } from "../types/update-profile";
import { ApiResponce } from "@/shared/types/api";
import { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
import { responses } from "@/features/auth/constants/response.constant";

export async function updateProfile({fields,req}:{fields:UpdateProfileFields,req:NextRequest}){
    // const jwt=await getNextAuthToken();
    // const token=jwt?.token;
    const token =await getToken({req})
    if(!token) return responses.unauthorized;
    console.log(token,"tokeen")
    const response=await fetch(`${process.env.NEXT_PUBLIC_API}/api/users/profile`,{
        method:'PATCH',
        headers:{
            ...HEADERS.jsonBody,
            ...HEADERS.authorization(token?.token)
        },
        body:JSON.stringify(fields)
    });
    const payload:ApiResponce<UpdateResponse>=await response.json();
    // if(payload.status !== true){
    //     throw new Error(payload.message)
    // }
    return payload
}