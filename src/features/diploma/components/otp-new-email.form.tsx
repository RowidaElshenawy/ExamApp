import VerifyOtpForm from "@/features/auth/components/register/verifyotp/verify-otp.form";
import useOTPNewEmail from "../hooks/use-otp-new-email";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { OTPSchema } from "@/features/auth/schemas/otp.schema";
import { VerifyOtpFields } from "@/features/auth/types/auth";
import { toast } from "sonner";
import useChangeEmail from "../hooks/use-change-email";
import { useState } from "react";
import { useSession } from "next-auth/react";
import { OTPNewEmailChangeProps } from "../types/change-email";

export default function OTPNewEmailChange({setEmailChangeStep,newEmail,setShowModal}:OTPNewEmailChangeProps){
    const{update}=useSession()
    const {mutate:changeEmail}=useChangeEmail()
    //mutation
    const{mutate:otpEmailChange,isPending,data,error}=useOTPNewEmail();
    //form
    const form=useForm<VerifyOtpFields>({
        resolver:zodResolver(OTPSchema),
        defaultValues:{
            code:''
        }
    })
    //function
    const onSubmit:SubmitHandler<VerifyOtpFields>=(values)=>{
        console.log(values,"cccccccc")
        if(values){
            otpEmailChange(values,{
                onSuccess:(data)=>{
                    if(data.status){
                    update({user:{
                        ...data?.payload.user
                        ,email:newEmail?.newEmail
                    }
                    })
                    setEmailChangeStep("changeEmail")
                    setShowModal(false)
                    toast.success("Your Email is changed")
                }
                }
            })
        }
    }
    //Edit
    const handleEdit=()=>{
        setEmailChangeStep("changeEmail")
    }
   
    return(
            <VerifyOtpForm key="OTPnewEmailchange" email={newEmail?.newEmail ?? ""} setStep={() => {}} newEmail={newEmail?.newEmail} title="OTPEmailChange" onSubmit={onSubmit} form={form} isPending={isPending} data={data} error={error} handleEdit={handleEdit} emailFn={changeEmail}/>
    )
}
