import { useEffect, useRef } from "react";
import { profileSchemaFields, TellUsMoreAboutYouProps, UseAuthMoreAboutYouProps } from "../types/auth";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { profileSchema } from "../schemas/profle.schema";
import { ValidationError } from "@/shared/types/api";


export default function useAuthMoreAboutYou({setStep,setUserInfo,email,errorRegister,paths}:UseAuthMoreAboutYouProps){
    const usernameRef = useRef<HTMLInputElement | null>(null);
    const firstNameRef = useRef<HTMLInputElement | null>(null);
    const lastNameRef = useRef<HTMLInputElement | null>(null);
    const usernameError= errorRegister?.find((e) => e.path === "username")?.message;
    const firstNameError= errorRegister?.find((e) => e.path === "firstName")?.message;
    const lastNameError= errorRegister?.find((e) => e.path === "lastName")?.message;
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
        // console.log(values,"profile");
        if(values){
             setUserInfo({...values,email});
             setStep("password");
             console.log(values)
             console.log(form.formState.errors,"helllo");
        }
        // console.log(errorRegister)
    }
    useEffect(() => {
        if (!paths?.length) return;
        if (paths.includes("firstName")) firstNameRef.current?.focus();
        else if (paths.includes("lastName")) lastNameRef.current?.focus();
        else if (paths.includes("username")) usernameRef.current?.focus();
    }, [paths]);
    return {form ,onSubmit,firstNameRef,lastNameRef,firstNameError,lastNameError,usernameRef,usernameError}
}