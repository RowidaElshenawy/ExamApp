import getExamById from "@/features/diploma/apis/exam.api";
import getResult from "@/features/diploma/apis/result.api";
import { NextRequest, NextResponse } from "next/server";
type Props = {
  params: Promise<{ examId: string }>;
};
export  async function GET(req:NextRequest,{params}:Props){
    // console.log(params.examId,"examifffffff")
    const resolvedParams = await params;
    const payload =await getExamById(req, {
    params: resolvedParams,
    });
    return NextResponse.json(payload);
}

export async function POST(req:NextRequest,{params}:Props){
    // const { examId } = await params;
    const answers=await req.json()
    const payload =await getResult({req,answers}); 
    return NextResponse.json(payload);
}