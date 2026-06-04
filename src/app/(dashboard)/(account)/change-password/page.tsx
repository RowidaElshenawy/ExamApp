'use client'
import useChangePassword from "@/features/diploma/hooks/use-change-password";
import { changePasswordSchema } from "@/features/diploma/schemas/change-password.schema";
import { changePasswordFields } from "@/features/diploma/types/change-email";
import PasswordForm from "@/shared/components/custom-ui/password-form";
import { ValidationError } from "@/shared/types/api";
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm} from "react-hook-form";

export default function ChangePasswordPage(){
    //mutation
     const {mutate:changePasswordMutate,isPending,error}=useChangePassword();
     const errors=Array.isArray(error)? error as ValidationError[] :[]
     const passwordErrors=errors.find(e=>e.path==="newPassword")?.messages?.join(',');
     const confirmPassword=errors.find(e=>e.path==="confirmPassword")?.message
     const tokenErrors =typeof error==="string" ? error :""
     //form
     const form =useForm<changePasswordFields>({
        resolver:zodResolver(changePasswordSchema),
        defaultValues:{
            currentPassword:'',
            newPassword: '',
            confirmPassword:'',
        }
     })
     //function
     const onSubmit:SubmitHandler<changePasswordFields>=(values)=>{
        console.log(values)
        changePasswordMutate(values)
     }
    return(
        <PasswordForm key="changePasswordPage" title="changePasswordPage" passwordErrors={passwordErrors} confirmPassword={confirmPassword}  buttonText="Update Password" form={form} onSubmit={onSubmit}  isPending={isPending} labelCurrentPassword="Current Password" labelPassword="New Password" labelConfirmedPassword="Confirm New Password" nameCurrentPassword="currentPassword" nameconfirmPassword="confirmPassword" namePassword="newPassword" tokenErrors={tokenErrors}/>
        
    )
}