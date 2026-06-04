import { responses } from "@/features/auth/constants/response.constant";
import { HEADERS } from "@/shared/constants/api.constant";
import { ApiResponce } from "@/shared/types/api";
import { getToken } from "next-auth/jwt";
import { NextRequest} from "next/server";

export default async function deleteAccount(req:NextRequest){
    const token=await getToken({req})
    if(!token)return responses.unauthorized
    const response=await fetch(`${process.env.NEXT_PUBLIC_API}/api/users/account`,{
        method:'DELETE',
        headers:{
            ...HEADERS.jsonBody,
            ...HEADERS.authorization(token?.token)
        }
    });
    const payload:ApiResponce<void>=await response.json()
    return payload
}