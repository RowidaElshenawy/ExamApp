import getExamById from "@/features/diploma/apis/exam.api";
import getResult from "@/features/diploma/apis/result.api";
import { NextRequest, NextResponse } from "next/server";

export  async function GET(req:NextRequest,{params}:{params:{examId:string}}){
    // console.log(params.examId,"examifffffff")
    const payload =await getExamById(req,{params});
    return NextResponse.json(payload);
}

export async function POST(req:NextRequest,{params}:{params:{examId:string}}){
    const answers=await req.json()
    const payload =await getResult({req,answers}); 
    return NextResponse.json(payload);
}