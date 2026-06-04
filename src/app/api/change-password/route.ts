import ChangePassword from "@/features/diploma/apis/change-password.api";
import { NextRequest, NextResponse } from "next/server";


export async function POST(req:NextRequest){
    const fields= await req.json()
    console.log(fields)
    const payload=await ChangePassword({req,fields});
    return NextResponse.json(payload)
}