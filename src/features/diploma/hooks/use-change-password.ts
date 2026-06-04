import { useMutation } from "@tanstack/react-query";
import { changePasswordFields } from "../types/change-email";
import { HEADERS } from "@/shared/constants/api.constant";
import { ApiResponce } from "@/shared/types/api";
import { toast } from "sonner";
import { useRouter } from "next/navigation";


export default function useChangePassword(){
    const router =useRouter()
    return useMutation({
        mutationFn:async(fields:changePasswordFields)=>{
            const response =await fetch(`/api/change-password`,{
                method:'POST',
                headers:{
                    ...HEADERS.jsonBody,
                },
                body:JSON.stringify(fields)
            });
            const payload:ApiResponce<void>=await response.json()
            if(!payload.status) throw payload.errors || payload.message
            return payload
        },
        onSuccess:(data)=>{
            console.log(data,"passSUCC")
            toast.success(data.message)
            router.push('/login')
        },onError:(data)=>{
            console.log(data,"passERROR")
        }
    })
}