import { useMutation } from "@tanstack/react-query";
import { VerifyOtpFields, verifyOtpReq } from "../types/auth";
import { verifyOtp } from "../apis/auth.api";

export default function useVerifyOTP(){
    return useMutation({
        mutationFn:async(fields:verifyOtpReq)=>{
            const response =await verifyOtp(fields);
            if(!response.status) throw new Error (response?.errors?.find(e=> e.path ==="code")?.message|| response.message)
            // console.log(response)
            return response
        },
        onSuccess:(data)=>{
            // console.log(data,"otp")
        },
        onError:(data)=>{
            // console.log(data,"errorotp")
        }
    })
}