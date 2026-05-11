'use client'
import { FieldGroup } from "@/shared/components/ui/field";
import InputForm from "./input-form";
import ButtonForm from "./button-form";
import { ChevronRight } from "lucide-react";
import {  SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { profileSchema } from "@/features/auth/schemas/profle.schema";
import { profileSchemaFields, TellUsMoreAboutYouProps } from "@/features/auth/types/auth";
import { useEffect, useRef, useState } from "react";
import { ValidationError } from "next/dist/compiled/amphtml-validator";

export default function TellUsMoreAboutYou({setStep,setUserInfo,email,errorRegister,paths}:TellUsMoreAboutYouProps) {
    const usernameRef = useRef<HTMLInputElement | null>(null);
    const firstNameRef = useRef<HTMLInputElement | null>(null);
    const lastNameRef = useRef<HTMLInputElement | null>(null);
    const usernameError = errorRegister?.find((e:ValidationError) => e.path === "username");
    const firstNameError = errorRegister?.find((e:ValidationError) => e.path === "firstName");
    const lastNameError = errorRegister?.find((e:ValidationError) => e.path === "lastName");
    //Form
    const form =useForm<profileSchemaFields>({
            resolver:zodResolver(profileSchema),
            defaultValues:{
                username:'',
                firstName:'',
                lastName:'',
                phone:'' ,
            }
        })
     //Functions
    const onSubmit:SubmitHandler<profileSchemaFields>=(values)=>{
        console.log(values,"profile");
        if(values){
             setUserInfo({...values,email});
             setStep("password");
             console.log(form.formState.errors,"helllo");
        }
        console.log(errorRegister)
    }
    useEffect(() => {
        if (!paths?.length) return;
        if (paths.includes("firstName")) firstNameRef.current?.focus();
        else if (paths.includes("lastName")) lastNameRef.current?.focus();
        else if (paths.includes("username")) usernameRef.current?.focus();
    }, [paths]);
  return (
    <>
        <h2 className="text-blue-600 text-2xl font-bold font-inter mt-4 mb-2.5">Tell us more about you</h2>
        <form onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
                <div className="flex gap-5">
                    <InputForm label="First name"  inputRef={firstNameRef}  name="firstName" id="input-field-firstname" type="text" placeholder="Ahmed" htmlFor="input-field-firstname" form={form}/>
                    <InputForm label="Last name" inputRef={lastNameRef} name="lastName" id="input-field-lastname" type="text" placeholder="Abdullah" htmlFor="input-field-lastname" form={form}/>
                </div>
                {firstNameError&& <p className="text-red-600 text-md">{firstNameError.message}</p>}
                {lastNameError&& <p className="text-red-600 text-md">{lastNameError.message}</p>}
                <InputForm label="Username" inputRef={usernameRef} name="username" id="input-field-username" type="text" placeholder="user123" htmlFor="input-field-username" form={form}/>
                {usernameError&& <p className="text-red-600 text-md">{usernameError.message}</p>}
                <InputForm label="Phone" name="phone" id="input-field-phone" type="tel" placeholder="1012345678" htmlFor="input-field-phone" form={form}/>
                <ButtonForm className='text-gray-800 bg-blue-50 border border-blue-600 gap-2.5 ' text='Next' icon={<ChevronRight />} form={form}/>
            </FieldGroup>
        </form>
      
    </>
  )
}
