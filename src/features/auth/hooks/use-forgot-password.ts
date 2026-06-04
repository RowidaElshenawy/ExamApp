import { useMutation } from "@tanstack/react-query";
import { RegisterFields } from "../types/auth";
import { forgotPassword } from "../apis/forgot-password.api";

export default function useForgotPassword(){
    return useMutation({
        mutationFn:async(fields:RegisterFields)=>{
            const response=await forgotPassword(fields)
            if(!response.status) throw new Error (response?.errors?.[0].message||response.message)
            return response
        },
        onSuccess:(data)=>{
            // console.log(data,"successforgotpassword")
        },
        onError:(data)=>{
            // console.log(data,"errorforgotpassword")
        }
    })
}