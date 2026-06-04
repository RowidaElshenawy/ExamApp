import { useMutation } from "@tanstack/react-query";
import { resetPassword } from "../apis/reset-password.api";
import { ResetPasswordReq } from "../types/auth";

export default function useResetPassword(){
    return useMutation({
        mutationFn:async(fields:ResetPasswordReq)=>{
            const response =await resetPassword(fields)
            if(!response.status) throw response.errors?response.errors : response.message
            return response
        },
        onSuccess:(data)=>{
            // console.log(data)
        },
        onError:(data)=>{
            // console.log(data)
        }
    })
}