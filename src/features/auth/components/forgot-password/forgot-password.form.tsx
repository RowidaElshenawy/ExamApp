'use client'
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgotPasswordSchema } from "@/features/auth/schemas/forgot-password.schema";
import { ForgotPasswordField, ForgotPasswordFormProps } from "@/features/auth/types/auth";
import { ChevronRight } from "lucide-react";
import ButtonForm from "@/app/(authentication)/_components/button-form";
import InputForm from "@/app/(authentication)/_components/input-form";
import { FieldGroup } from "@/shared/components/ui/field";
import EmailForm from "@/shared/components/custom-ui/email-form";
import useForgotPassword from "../../hooks/use-forgot-password";
import { toast } from "sonner";


export default function ForgotPasswordForm({setForgotPasswordSteps,setEmail}:ForgotPasswordFormProps){
    //Mutayion
    const{mutate:forgotPassword,isPending,error}=useForgotPassword()
    //Form
    const form =useForm<ForgotPasswordField>({
        resolver:zodResolver(forgotPasswordSchema),
        defaultValues:{
        email:''
        }
    });
    //Function
    const onSubmit:SubmitHandler<ForgotPasswordField>=(values)=>{
        // console.log(values)
        forgotPassword(values,{
            onSuccess:(data)=>{
                toast.success(data?.message)
                setEmail(values.email)
                setForgotPasswordSteps("passwordResetSent")   
            }
        })
    }
    return(
        <EmailForm form={form} onSubmit={onSubmit} isPending={isPending} error={error} setForgotPasswordSteps={setForgotPasswordSteps}/>
    )
}