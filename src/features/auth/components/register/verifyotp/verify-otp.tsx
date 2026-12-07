'use client'
import { VerifyOtpFields, VerifyOtpProps} from "@/features/auth/types/auth";
import VerifyOtpForm from "@/features/auth/components/register/verifyotp/verify-otp.form";
import useOtpSubmitForm from "@/features/auth/hooks/use-otp-submit";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { OTPSchema } from "@/features/auth/schemas/otp.schema";
import UseVerifyOTP from "@/features/auth/hooks/use-otp";
import { useEffect, useState } from "react";
import useRegister from "@/features/auth/hooks/use-register";
export default function VerifyOtp({email,setStep,setFocusEmail}:VerifyOtpProps) {

  const {onSubmit,form,isPending,error,data,register}=useOtpSubmitForm({email,setStep})
  
  const handleEdit=()=>{
  setStep("register")
  setFocusEmail(true)
  }
  
  return (
    <VerifyOtpForm key="otpEmail"  email={email} setStep={setStep} handleEdit={handleEdit} onSubmit={onSubmit} form={form} isPending={isPending} error={error} data={data} emailFn={(values) => register({ email: values.email ?? email })}/>
  )
}
