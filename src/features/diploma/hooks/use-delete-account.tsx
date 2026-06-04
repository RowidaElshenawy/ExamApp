import { HEADERS } from "@/shared/constants/api.constant";
import { useMutation } from "@tanstack/react-query";
import { ApiResponce } from '@/shared/types/api';
import { toast } from "sonner";
import { signOut } from "next-auth/react";

export default function useDeleteAccount(){
    return useMutation({
        mutationFn:async()=>{
            const response =await fetch(`/api/otp-email-change`,{
                method:'DELETE',
                headers:{
                    ...HEADERS.jsonBody
                }
            })
            const payload:ApiResponce<void>=await response.json()
            if(!payload.status) throw payload.message
            return payload
        },
        onSuccess:(data)=>{
            console.log(data,"deleteaccountsuccesss")
            signOut({
                callbackUrl:'/login'
            })
            toast.success(data.message);
        },
        onError:(data)=>{
            console.log(data,"errorDELETACCOUNT")
        }
    })
}