import { useMutation } from "@tanstack/react-query"
import { RegisterFields } from "../types/auth"
import { register } from "../apis/auth.api"
import { ValidationError } from "@/shared/types/api";
import { error } from "console";

export default function useRegister(){
    return useMutation({
        mutationFn:async(fields:RegisterFields)=>{
            const response=await register(fields);
            // if(response?.code===409) throw new Error(response?.message)
            if(!response.status) throw new Error(response?.errors?.[0].message||response?.message);
            return response
        },
        onSuccess:(data)=>{
            // console.log(data,"emaildata")

        },
        onError:(data)=>{
            console.log(data,"emailerror")
        }
    })
}