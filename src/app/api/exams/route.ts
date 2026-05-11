import getExamsByDiplomaId from "@/features/diploma/apis/exams.api";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req:NextRequest){
    const payload =await getExamsByDiplomaId(req);
    return NextResponse.json(payload)
}