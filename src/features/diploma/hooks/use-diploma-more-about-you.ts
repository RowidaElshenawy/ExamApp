
import { SubmitHandler, useForm } from "react-hook-form";
import useUpdateProfile from "./use-update-profile";
import { zodResolver } from "@hookform/resolvers/zod";
import { updateProfileSchema } from "../schemas/update.schema";
import { UpdateProfileFields } from "../types/update-profile";
import { useSession } from "next-auth/react";
import { useState } from "react";

export default function useDiplomaMoreAboutYou(){
    const sessionData=useSession()
    const userName=sessionData.data?.user.username
    const email=sessionData.data?.user.email
    const[ firstNameError,setFirstNameError]=useState("")
    const [lastNameError,setLastNameError]=useState("")
    const [phoneError,setPhoneError]=useState("")
    const [globalError,setGlobalError]=useState("")
    //mutation
    const{mutate:update}=useUpdateProfile({setLastNameError,setFirstNameError,setPhoneError,setGlobalError})
    //form
    const form=useForm<UpdateProfileFields>({
        resolver:zodResolver(updateProfileSchema),
        defaultValues:{
            firstName: '',
            lastName: '',
            phone: '',
        }
    });
    //function
    const onSubmit:SubmitHandler<UpdateProfileFields>=(values)=>{
        if(values){
            // const countryCode=localStorage.getItem("selected-country")
            
             update({...values,phone:values.phone.slice(2)})
            console.log("2222",values)
             console.log(form.formState.errors,"helllo");
        }
       
    }
    return{onSubmit,form,email,userName,firstNameError,lastNameError,phoneError,globalError}
    
}
