import { useMutation } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { UpdateProfileFields, UpdateResponse, UseUpdateProfileProps } from "../types/update-profile";
import { ApiResponce } from "@/shared/types/api";



export default function useUpdateProfile({ setLastNameError,setFirstNameError,setPhoneError,setGlobalError}:UseUpdateProfileProps){
    const{update}=useSession();
    
    return useMutation({
        mutationFn:async(fields:UpdateProfileFields)=>{
            console.log({...fields,phone:fields.phone.slice(2)})
            const response=await fetch(`/api/account`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(fields),
        });
            const payload:ApiResponce<UpdateResponse>=await response.json()
            if(!payload.status) throw payload.errors || payload.message ;
            console.log(payload);
            return payload;
        },
        onSuccess:(data)=>{
            console.log(data,"dataaaaaaaaaaaaaprofile")
            setFirstNameError("")
            setLastNameError("")
            setPhoneError("")
            setGlobalError("")
           update({
                user:{...data.payload.user}
            })
        },
        onError:(data)=>{
            console.log(data,"errorprofile")
            if(Array.isArray(data)){
                setFirstNameError(data.find((e)=>e.path==="firstName")?.message)
                console.log(data.find((e)=>e.path==="firstName")?.message)
                setLastNameError(data.find((e)=>e.path==="lastName")?.message)
                setPhoneError(data.find((e)=>e.path==="phone")?.message)
            }if(typeof(data)==="string"){
                setGlobalError(data)
            }
        }
    })
}