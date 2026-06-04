import { useMutation } from "@tanstack/react-query";
import { registerAction } from "../actions/register.action";
import { registerActionProps } from "../types/auth";
import { useRouter } from "next/navigation";

export default function useProfile(){
    const router =useRouter()
    return useMutation({
        mutationFn:async(fields:registerActionProps)=>{
            const response= await registerAction(fields);
            // if(response && !response.status) throw new Error(response.errors?.flatMap((e)=>e.message || e.messages).join(",")||response.message||"Registration failed")
            if(response && !response.status) throw response.errors 
            return response
        },
        onSuccess:(data)=>{
            console.log(data)
            // router.push("/login")
            // location.href="/login"
        },
        onError:(data)=>{
            console.log(data,"dataerrorprofile")
        }
    })
}