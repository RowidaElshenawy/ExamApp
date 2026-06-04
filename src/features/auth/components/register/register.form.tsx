'use client'
import ButtonForm from "@/app/(authentication)/_components/button-form";
import InputForm from "@/app/(authentication)/_components/input-form"
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronRight, CircleX } from "lucide-react";
import { SubmitHandler, useForm } from "react-hook-form";
import { registerSchema } from "../../schemas/register.schema";
import { RegisterFields, RegisterFormProps } from "../../types/auth";
import useRegister from "../../hooks/use-register";
import EmailForm from "@/shared/components/custom-ui/email-form";

export default function RegisterForm({setStep,setEmail, emailRef}:RegisterFormProps){
    //mutation
    const {mutate:register,isPending,error}=useRegister()
    // Form
    const form =useForm<RegisterFields>({
        resolver:zodResolver(registerSchema),
        defaultValues:{
            email:''
        }
    })
    // Function
    const onSubmit:SubmitHandler<RegisterFields>=(values)=>{
        setEmail(values.email)
        // mutate function
        register(values,{
            onSuccess:()=>{
                setStep("otp")
            }
        })
        // console.log(values)
    }
    return(
        <EmailForm name="email" key="registerEmailForm" form={form}  onSubmit={onSubmit}  isPending={isPending} error={error} emailRef={emailRef}/>
    )
}