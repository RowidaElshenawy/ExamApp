import deleteAccount from "@/features/diploma/apis/delete-account.api";
import getOtpEmailChange from "@/features/diploma/apis/otp-email-change";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req:NextRequest){
    const otpNewEmail=await req.json();
    const payload=await  getOtpEmailChange({req,otpNewEmail})
    return NextResponse.json(payload)
}

export async function DELETE(req:NextRequest){
    const payload=await deleteAccount(req);
    return NextResponse.json(payload)
}