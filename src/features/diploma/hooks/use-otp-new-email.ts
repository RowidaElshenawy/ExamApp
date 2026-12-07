import { HEADERS } from "@/shared/constants/api.constant";
import { ApiResponce } from "@/shared/types/api";
import { useMutation } from "@tanstack/react-query";
import { TOtpNewEmailChange } from "../types/change-email";
import { VerifyOtpFields } from "@/features/auth/types/auth";
export default function useOTPNewEmail(){
    return useMutation<ApiResponce<TOtpNewEmailChange>, Error, VerifyOtpFields>({
        mutationFn:async(fields)=>{
            console.log(fields,"mutaotp")
            const response =await fetch(`/api/otp-email-change`,{
                method:'POST',
                headers:{
                    ...HEADERS.jsonBody
                },
                body:JSON.stringify(fields)
            });
            const payload:ApiResponce<TOtpNewEmailChange>=await response.json();
            if(!payload.status) throw  payload.errors?.[0] || payload 
            return payload
        },
        onSuccess:(data)=>{
            console.log(data,"successOTPnewEmail")
        },
        onError:(data)=>{
            console.log(data,"errorOTPnewEmail")
        }
    })
}