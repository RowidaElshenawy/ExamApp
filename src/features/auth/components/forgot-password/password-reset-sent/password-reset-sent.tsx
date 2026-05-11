import { ArrowLeft } from "lucide-react";
import HeaderAuth from "../../../../../app/(authentication)/_components/header";
import Link from "next/link";
import ButtonForm from "../../../../../app/(authentication)/_components/button-form";
import { PasswordResetSentProps } from "@/features/auth/types/auth";


export default function PasswordResetSent({email,setForgotPasswordSteps}:PasswordResetSentProps) {
  return (
    <>
        <button onClick={()=>setForgotPasswordSteps("forgotPassword")} className="border-2 border-gray-200 px-0.5 py-2 inline-block mb-10"> <ArrowLeft /> </button>
        <div>
            <HeaderAuth>Password Reset Sent</HeaderAuth>
            <p className=" text-md font-normal mt-4 mb-16">
                <span>We have sent a password reset link to:
                <span className="text-blue-600 block">{email}.</span>
                </span>
                <span className="text-gray-800 py-6 inline-block">Please check your inbox and follow the instructions to reset your password.</span>
                <span className="text-gray-500">If you don’t see the email within a few minutes, check your spam or junk folder.</span>
            </p>
            <ButtonForm href="/register"  description='Don’t have an account? ' textLink='Create yours'/>
        </div>
    </>
  )
}
