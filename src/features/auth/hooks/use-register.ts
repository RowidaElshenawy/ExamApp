import { useMutation } from "@tanstack/react-query"
import { RegisterFields } from "../types/auth"
import { register } from "../apis/auth.api"
import { ValidationError } from "@/shared/types/api";

export default function useRegister(){
    return useMutation({
        mutationFn:async(fields:RegisterFields)=>{
            const response=await register(fields);
            if(!response.status) throw new Error(response.errors?.[0].message);
            return response
        },
        onSuccess:(data)=>{
            console.log(data,"emaildata")

        },
        onError:(data)=>{
            console.log(data,"emailerror")
        }
    })
}