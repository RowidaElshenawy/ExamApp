import { ApiResponce, ErrorResponce, IPaginatedResponse } from "@/shared/types/api";
import { IDiploma } from "../types/diploma";
import { HEADERS, PAGINATION_LIMIT } from "@/shared/constants/api.constant";
import { NextRequest, userAgent } from "next/server";
import { getToken } from "next-auth/jwt";
import { responses } from "@/features/auth/constants/response.constant";

export default async function getDiplomas(req:NextRequest){
    //devices
    const {device}=userAgent(req)
    const viewPort=device.type||'desktop'
    const defaultLimit=viewPort==='desktop'?12:3
    const page=Number(req.nextUrl.searchParams.get('page')||1);
    const limit=Number(req.nextUrl.searchParams.get('limit')||defaultLimit);
    const search = req.nextUrl.searchParams.get("search");
    const sortBy = req.nextUrl.searchParams.get("sortBy");
    const sortOrder = req.nextUrl.searchParams.get("sortOrder");
    const immutable = req.nextUrl.searchParams.get("immutable");
    const token =await getToken({req})
    const params = new URLSearchParams();
    params.set("page", String(page));
    params.set("limit", String(limit));
    if (search) params.set("search", search);
    if (sortBy) params.set("sortBy", sortBy);
    if (sortOrder) params.set("sortOrder", sortOrder);

if (immutable && immutable !== "null") {
  params.set("immutable", immutable);
}
    // console.log(token,"tttttttttttt")
    if(!token) return responses.unauthorized
    const response=await fetch(`${process.env.NEXT_PUBLIC_API}/api/diplomas?${params.toString()}`,{
        method:'GET',
        headers:{
            ...HEADERS.authorization(token?.token)
        }
    });
    const payload:ApiResponce<IPaginatedResponse<IDiploma>>=await response.json();
    return payload;
}