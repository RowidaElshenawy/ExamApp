'use client'
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/shared/components/ui/field"
// import { Input } from "@/shared/components/ui/input"
// import { Button } from '@/shared/components/ui/button'
import Link from 'next/link'
import InputForm from "@/app/(authentication)/_components/input-form"
import ButtonForm from "@/app/(authentication)/_components/button-form"
import { SubmitHandler, useForm } from "react-hook-form"
import { LoginFields } from "../../types/auth"
import { zodResolver } from "@hookform/resolvers/zod"
import { loginSchema } from "../../schemas/login.schema"
import useLogin from "../../hooks/use-login"
import { CircleX } from "lucide-react"
import TextError from "@/shared/components/custom-ui/text-error"

export default function LoginForm(){
    //mutation
    const {mutate:login,isPending,error}=useLogin()
    // Form
    const form =useForm<LoginFields>({
        resolver:zodResolver(loginSchema),
        defaultValues:{
            username:'',
            password:''  
        }
    })
    //Functions
    const onSubmit:SubmitHandler<LoginFields>=(values)=>{
        console.log(values,"values");
        login(values);
    }
    // console.log(form.formState.errors)
    return(
        <form onSubmit={form.handleSubmit(onSubmit)}  className='flex flex-col gap-4 pt-6'>
            {/* Username */}
            <InputForm label="Username" name="username" id="input-field-username" type="text" placeholder="user123" htmlFor="input-field-username" form={form} autoComplete="username"/>
            <InputForm label="Password" name='password' id='input-field-password' type="password" placeholder='******' htmlFor="input-field-password" description="Forgot your password?" form={form} autoComplete="current-password"/>
            {/* submit feedback */}
            {/* {error?.message && <p className="text-sm text-red-600 font-normal bg-red-50 border border-red-600 p-2.5 text-center relative mt-4"><CircleX size={18} className="absolute left-1/2 top-0 -translate-y-1/2 -translate-x-1/2"/>Something went wrong</p>} */}
            {error?.message && <TextError textError="Something went wrong"/>}
            {/* submit button  */}
            <ButtonForm href="/register" text='Login' description='Don’t have an account? ' textLink='Create yours' isPending={isPending} form={form}/>
        </form>
    )
}