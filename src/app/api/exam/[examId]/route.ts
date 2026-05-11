import getExamById from "@/features/diploma/apis/exam.api";
import { NextRequest, NextResponse } from "next/server";

export  async function GET(req:NextRequest,{params}:{params:{examId:string}}){
    console.log(params.examId,"examifffffff")
    const payload =await getExamById(req,{params});
    return NextResponse.json(payload);
}