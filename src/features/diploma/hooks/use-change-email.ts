import { HEADERS } from "@/shared/constants/api.constant";
import { ApiResponce } from "@/shared/types/api";
import { useMutation } from "@tanstack/react-query";
import { signOut } from "next-auth/react";
import { toast } from "sonner";

export default function useChangeEmail(){
    
    return useMutation({
        mutationFn:async(fields)=>{
            console.log(fields,"ff")
            const response=await fetch(`/api/account`,{
                method:'POST',
                headers:{
                    ...HEADERS.jsonBody
                },
                body:JSON.stringify(fields)
            });
            const payload:ApiResponce<void>=await response.json()
            if(!payload.status) throw payload.errors?.[0] || payload;
            return payload
        },onSuccess:(data)=>{
            console.log(data,"changeEmailsucceess")
        },
        onError:(data)=>{
            console.log(data,"chngeemailerror")
        }
    })
}