'use client'
import HeaderAuth from "../_components/header";
import InputForm from "../_components/input-form";
import { Button } from "@/shared/components/ui/button";

import ForgotPasswordForm from "@/features/auth/components/forgot-password/forgot-password.form";
import PasswordResetSent from "../../../features/auth/components/forgot-password/password-reset-sent/password-reset-sent";
import InputPassword from "../_components/input-password";
import { useState } from "react";
import { ForgotPasswordSteps } from "@/features/auth/types/auth";


export default function ForgotPasswordPage() {
  const [forgotPasswordSteps,setForgotPasswordSteps]=useState<ForgotPasswordSteps>("forgotPassword");
  const[email,setEmail]=useState<string>("")
  // export type ForgotPasswordSteps="forgotPassword"|"passwordResetSent"|"createNewPassword"
  return (
    // multi step form
    <div  className='basis-4/5 h-2/4 '>
      {forgotPasswordSteps==="forgotPassword" && 
      <>
      <HeaderAuth>Forgot Password</HeaderAuth>
      <p className="text-gray-500 text-md font-normal pt-2.5 pb-10">Don’t worry, we will help you recover your account.</p>
      <ForgotPasswordForm setForgotPasswordSteps={setForgotPasswordSteps} setEmail={setEmail}/>
      </>}
      {forgotPasswordSteps==="passwordResetSent" && <PasswordResetSent setForgotPasswordSteps={setForgotPasswordSteps} email={email} />}
      {/* <CreatNewPassword/>} */}
      {/* test password input */}
      {/* <InputPassword/> */}

    </div>
  )
}
