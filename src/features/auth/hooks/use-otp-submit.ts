import { SubmitHandler, useForm } from "react-hook-form";
import { UseOtpSubmitFormProps, VerifyOtpFields } from "../types/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { OTPSchema } from "../schemas/otp.schema";
import useVerifyOTP from "./use-otp";
import { useEffect, useState } from "react";
import useRegister from "./use-register";

export default function useOtpSubmitForm({email,setStep}:UseOtpSubmitFormProps){
const {mutate:register}=useRegister()
//mutation
const {isPending,mutate:VerifyOTP,data,error}=useVerifyOTP();
//form
const form =useForm<VerifyOtpFields>({
    resolver:zodResolver(OTPSchema),
    defaultValues:{
        code:''
    },
})
//function
const onSubmit:SubmitHandler<VerifyOtpFields>=(values)=>{
    if(values&&email){
        VerifyOTP({...values,email},{
            onSuccess:()=>{
                setStep("profile")
            }
        })
    }
}

    return{onSubmit,form,isPending,error,data,register}
}