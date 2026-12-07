'use client'
import { ResetPasswordField } from "@/features/auth/types/auth";
import HeaderAuth from "../_components/header";
import PasswordForm from "@/shared/components/custom-ui/password-form";
import { useRouter, useSearchParams } from "next/navigation";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ResetPasswordSchema } from "@/features/auth/schemas/reset-password.schema";
import useResetPassword from "@/features/auth/hooks/use-reset-password";
import { ValidationError } from "@/shared/types/api";
import { toast } from "sonner";
import { Suspense } from "react";

function ResetPasswordForm(){
  //navigate 
  const router =useRouter()
  //token
  const searchParamsResult=useSearchParams();
  const token =searchParamsResult.get("token")
  //mutation
  const {mutate:resetPassword,isPending,error}=useResetPassword()
  //Errors
  const errors:ValidationError[] =Array.isArray(error)? error:[]
  const passwordError=errors?.find(e=>e.path === "newPassword")
  const passwordErrors=passwordError?.messages?.join(',') || passwordError?.message
  const confirmPassword=errors?.find(e=>e.path === "confirmPassword")?.message
  const tokenErrors=typeof error==="string" ? error :""
  // console.log(passwordErrors,"pass",confirmPassword,"con",tokenErrors,"token")
  //Form
  const form=useForm<ResetPasswordField>({
    resolver:zodResolver(ResetPasswordSchema),
    defaultValues:{
      newPassword:'',
      confirmPassword:'',
    }
  })
  //Function
  const onSubmit:SubmitHandler<ResetPasswordField>=(values)=>{
    // console.log(values)
    if(token){
      resetPassword({...values,token},{
        onSuccess:(data)=>{
          toast.success(data.message)
          router.replace("/login")
        },
        onError:(data)=>{
          // console.log(data)
          toast.error(typeof data==="string" ? data :"")
          router.replace("/forgot-password");
        }
      })
    }
    
  }
  return (
    <div className='basis-4/5 h-2/4 '>
      <HeaderAuth>Create a New Password</HeaderAuth>
      <p className="text-gray-500 text-md font-normal mt-2.5 mb-10">Create a new strong password for your account.</p>
      <PasswordForm key="resetPasswordPage" passwordErrors={passwordErrors} confirmPassword={confirmPassword}  buttonText="Reset Password" form={form} onSubmit={onSubmit}  isPending={isPending}  labelPassword="New Password" labelConfirmedPassword="Confirm New Password" nameconfirmPassword="confirmPassword" namePassword="newPassword" tokenErrors={tokenErrors}/>
    </div>
  )
} 
export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ResetPasswordForm />
    </Suspense>
  );
}