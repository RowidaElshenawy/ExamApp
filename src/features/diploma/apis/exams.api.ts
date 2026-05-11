
import { responses } from '@/features/auth/constants/response.constant';
import { HEADERS } from '@/shared/constants/api.constant';
import { ApiResponce, IPaginatedResponse } from '@/shared/types/api';
import { getToken } from 'next-auth/jwt';
import { NextRequest, userAgent } from 'next/server';
import { IExams } from '../types/exams';

export default async function getExamsByDiplomaId(req:NextRequest) {
    //devices
    const {device}=userAgent(req);
    //variables
    const viewPort=device.type||'desktop'
    const defaultLimit=viewPort==='desktop'?12:3
    const page=Number(req.nextUrl.searchParams.get('page')||1);
    const limit=Number(req.nextUrl.searchParams.get('limit')||defaultLimit);
    const diplomaId=req.nextUrl.searchParams.get('diplomaId')
    const token =await getToken({req})
    if(!token) return responses.unauthorized
    
    
    const response =await fetch(`${process.env.NEXT_PUBLIC_API}/api/exams?diplomaId=${diplomaId}&page=${page}&limit=${limit}`,{
        method:'GET',
        headers:{
            ...HEADERS.authorization(token?.token)
        }
    })
    const payload:ApiResponce<IPaginatedResponse<IExams>> = await response.json();
    return payload;
}

