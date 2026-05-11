'use client'
import { Field, FieldGroup } from "@/shared/components/ui/field";
import HeaderAuth from "../_components/header";
import InputForm from "../_components/input-form";
import ButtonForm from "../_components/button-form";
import { ChevronRight } from "lucide-react";
import VerifyOtp from "../../../features/auth/components/register/verifyotp/verify-otp";
import TellUsMoreAboutYou from "../_components/tell-us-more-about-you";
import CreateStrongPassword from "../_components/create-strong-password";
import RegisterForm from '@/features/auth/components/register/register.form'
import {  useEffect, useRef, useState } from "react";
import { profileSchemaFields, Steps, UserInfo } from "@/features/auth/types/auth";
import { ValidationError } from "@/shared/types/api";


export default function Registerpage() {
  // multi step form 
  const [step,setStep]=useState<Steps>("register");
  const [email,setEmail]=useState<string>("");
  const emailRef = useRef<HTMLInputElement | null>(null);
  const [focusEmail, setFocusEmail] = useState(false);
  const [userInfo,setUserInfo]=useState<UserInfo|null>(null)
  const[paths,setPaths]=useState<string[]>([])
  const [errorRegister,setErrorRegister]=useState<ValidationError|[]>([])
  useEffect(() => {
    if (step === "register" && focusEmail && emailRef.current) {
      emailRef.current?.focus();
      setFocusEmail(false)
    }
  }, [step, focusEmail]);

  return (
        <div className='basis-4/5 h-2/4 max-w-113'>
          <HeaderAuth>Create Account</HeaderAuth>
          {step==="register" &&  <RegisterForm setStep={setStep} setEmail={setEmail} emailRef={emailRef} setFocusEmail={setFocusEmail}/>}
          {step==="otp" && <VerifyOtp setStep={setStep} email={email} setFocusEmail={setFocusEmail} />}
          {step==="profile" && <TellUsMoreAboutYou setStep={setStep} setUserInfo={setUserInfo} email={email} errorRegister={errorRegister} paths={paths}/>}
          {userInfo&&step==="password" && <CreateStrongPassword  userInfo={userInfo} setStep={setStep} setPaths={setPaths} paths={paths} setErrorRegister={setErrorRegister}/>}
        </div>
  )
}
