'use client'
import { FieldGroup } from '@/shared/components/ui/field'
import React, { useEffect, useRef, useState } from 'react'
import ButtonForm from './button-form'
import InputForm from './input-form'
import {creatPasswordSchemaFields, CreatPasswordProps} from '@/features/auth/types/auth'
import { zodResolver } from '@hookform/resolvers/zod'
import { SubmitHandler, useForm } from 'react-hook-form'
import { creatPasswordSchema } from '@/features/auth/schemas/creat-password.schema'
import useProfile from '@/features/auth/hooks/use-profile'
import { CircleX } from 'lucide-react'
import { ValidationError } from '@/shared/types/api'
import PasswordForm from '@/shared/components/custom-ui/password-form'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'



export default function CreateStrongPassword({userInfo,setStep,paths,setPaths,setErrorRegister}:CreatPasswordProps) {
    //router
    const passwordRef=useRef<HTMLInputElement|null>(null)
    //mutation
    const {mutate:register,isPending,error}=useProfile();
    const errors =Array.isArray(error)? error as ValidationError[] :[]
    // const errorString=typeof error === "string"? error:"";
    const passwordErrors=errors.find(e=>e.path==="password")?.messages?.join(',')
    const confirmPassword=errors.find(e=>e.path==="confirmPassword")?.message
    const newPaths=errors?.map((e) => e.path)
    // Form
    const form =useForm<creatPasswordSchemaFields>({
        resolver:zodResolver(creatPasswordSchema),
        defaultValues:{
          password: '',
          confirmPassword: '',
        }
    })
    //Functions
    const onSubmit:SubmitHandler<creatPasswordSchemaFields>=(values)=>{
        console.log(values,"values creatpassword",error);
        if(values && userInfo){
          register({...values,...userInfo});
          if(paths.includes("username")||paths.includes("phone")||paths.includes("lastName")||paths.includes("firstName")){
             setStep("profile")
          }
        }
    }
    useEffect(()=>{
      if (!error) return;
      if(error){
        setPaths(newPaths);
        setErrorRegister(errors);
        if(newPaths && newPaths.includes("password")) passwordRef.current?.focus()
      }
    },[error])
  return (
    <>
      <h2 className="text-blue-600 text-2xl font-bold font-inter mt-4 mb-8">Create a strong password</h2>
      <PasswordForm key="creat-strong-password" buttonText='Create Account' nameconfirmPassword="confirmPassword" namePassword="password"   form={form} onSubmit={onSubmit} isPending={isPending} passwordErrors={ passwordErrors} confirmPassword={confirmPassword} passwordRef={passwordRef} labelPassword="Password" labelConfirmedPassword="Confirm Password"/>
    </>
  )
}
