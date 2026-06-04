import ButtonForm from "@/app/(authentication)/_components/button-form";
import { InputOTPPattern } from "@/app/(authentication)/_components/input-otp";
import useVerifyOTP from "@/features/auth/hooks/use-otp";
import useOtpSubmitForm from "@/features/auth/hooks/use-otp-submit";
import useRegister from "@/features/auth/hooks/use-register";
import { OTPSchema } from "@/features/auth/schemas/otp.schema";
import { VerifyOtpFields, VerifyOtpFormProps, VerifyOtpProps } from "@/features/auth/types/auth";
import TextError from "@/shared/components/custom-ui/text-error";
import { FieldGroup } from "@/shared/components/ui/field";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleX } from "lucide-react";
import { useEffect, useState } from "react";
import { Controller, SubmitHandler, useForm } from "react-hook-form";


export default function VerifyOtpForm({email,setStep,handleEdit,onSubmit,form,isPending,error,data,emailFn,title,newEmail}:VerifyOtpFormProps){
const [time,setTime]=useState(60)
const resetTimer = () => {
    console.log(email,"otppppppp ")
    if(email){
         emailFn({email})
    }
    if(newEmail){
        emailFn({newEmail})
    }
   
    setTime(60);
};
useEffect(()=>{
    if(time<= 0)return
    const interval =setInterval(()=>{
        setTime((prev)=>prev-1)
    },1000)
    return ()=>clearInterval(interval)
},[time])
return(
    <>
        <h2 className={`text-blue-600 text-2xl font-bold font-inter mt-4 mb-2.5 ${title==="OTPEmailChange" ? "px-9" :""}`}>Verify OTP</h2>
        <p className={`text-md font-normal text-gray-500 ${title==="OTPEmailChange" ? "px-9" :""}`}>Please enter the 6-digits code we have sent to:
            <span className="text-gray-800 font-medium">{email?email:newEmail}.<button className="text-blue-600 mr-0.5" onClick={()=>handleEdit()}>Edit</button></span>
        </p>
        <form onSubmit={form.handleSubmit(onSubmit)} >
            <FieldGroup>
                <div className={`${title==="OTPEmailChange" ? "px-9" :"mb-10 "}`}>
                    <Controller name="code" control={form.control} render={({field,fieldState})=>(
                        <InputOTPPattern  value={field.value} onChange={field.onChange} fieldState={fieldState}/>
                    )}/>
                    {/* {error &&<p className="text-sm text-red-600 font-normal bg-red-50 border border-red-600 p-2.5 text-center relative mt-4"><CircleX size={18} className="absolute left-1/2 top-0 -translate-y-1/2 -translate-x-1/2"/>{error?.message}</p>} */}
                    {error && <TextError textError={error?.message}/>}
                    <span className="text-gray-500 text-sm font-medium mt-6 inline-block">You can request another code in: {time>0?`${time}s`:<span className="cursor-pointer text-blue-600" onClick={resetTimer}>Resend Code</span>}</span>
                </div>
                 {title==="OTPEmailChange" ? <div className="bg-gray-50 border-gray-200 p-6 border-t mt-11"><ButtonForm form={form} isPending={isPending}  text='Verify Code'  className=" py-3.5 bg-blue-600 "/></div>
                :<ButtonForm className='text-gray-800 bg-blue-50 border border-blue-600 gap-2.5 ' text='Verify Code' isPending={isPending} form={form} time={time} status={data?.status}/>}
            </FieldGroup>
        </form>
    </>
)
}