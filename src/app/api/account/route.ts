
import changeEmail from "@/features/diploma/apis/change-email.api";
import { updateProfile } from "@/features/diploma/apis/user.api";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(req:NextRequest){
    const fields = await req.json();
    const payload=await updateProfile({req,fields});
    return NextResponse.json(payload);
}

export async function POST(req:NextRequest){
    const newEmail=await req.json();
    const payload=await changeEmail({req,newEmail});
    return NextResponse.json(payload)
}