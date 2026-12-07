import EmailForm from "@/shared/components/custom-ui/email-form";
import useChangeEmail from "../hooks/use-change-email";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { changeEmailSchema } from "../schemas/change-email.schema";
import { changeEmailField} from "../types/change-email";
import { toast } from "sonner";
import { ChangeEmailFormProps } from "../types/change-email";
export default function ChangeEmailForm({setEmailChangeStep,setNewEmail}:ChangeEmailFormProps){
    //mutation
    const {mutate:changeEmail,error,isPending}=useChangeEmail()
    //form
    const form =useForm<changeEmailField >({
        defaultValues:{
            newEmail:''
        },
        resolver:zodResolver(changeEmailSchema)
    })
    //function
    const onSubmit:SubmitHandler<changeEmailField>=(values)=>{
        console.log(values,"newEmail")
        if(values){
            setNewEmail(values);
            changeEmail(values,{
                onSuccess:(data)=>{
                    setEmailChangeStep("sentOtpToNewEmail")
                    toast.success(data?.message)
                }
            })
        }
    }
    return(
        <EmailForm  key="changeEmailForm" title="changeEmailForm" form={form} onSubmit={onSubmit} error={error} isPending={isPending} />
    )
}



  