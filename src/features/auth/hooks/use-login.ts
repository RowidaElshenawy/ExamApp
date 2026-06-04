import { useMutation } from "@tanstack/react-query";
import { LoginFields } from "../types/auth";
import { signIn } from "next-auth/react";

export default function useLogin(){
    //mutation
    return useMutation({
        mutationFn:async(fields:LoginFields)=>{
            const response =await signIn('credentials',{
                username:fields.username,
                password:fields.password,
                redirect:false
            });
            if(!response?.ok) throw response?.error
            return response;
        },
        onSuccess:()=>{
            const callbackUrl=new URLSearchParams(location.search).get('callbackUrl')||'/';
            location.href=callbackUrl
        },
        onError:(data)=>{
            console.log(data)
        }
    })

}