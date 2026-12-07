import InputForm from "@/app/(authentication)/_components/input-form";
import { FieldGroup } from "../ui/field";
import ButtonForm from "@/app/(authentication)/_components/button-form";
import { CircleX } from "lucide-react";
import { PasswordFormProps } from "@/shared/types/custom-ui";
import TextError from "./text-error";

export default function PasswordForm({form,onSubmit,error,isPending,passwordErrors,confirmPassword,passwordRef,labelPassword,labelConfirmedPassword,nameconfirmPassword, namePassword,buttonText,tokenErrors,title,labelCurrentPassword,nameCurrentPassword}:PasswordFormProps){
    return(
        <form onSubmit={form.handleSubmit(onSubmit)}>
                <FieldGroup className='gap-4'>
                    {title==="changePasswordPage" &&  labelCurrentPassword && nameCurrentPassword &&  (                   
                    <InputForm label={labelCurrentPassword}  name={nameCurrentPassword} id='input-field-current-password' type="password" placeholder='******' htmlFor="input-field-current-password" form={form}/>
                    )}
                    <InputForm label={labelPassword} inputRef={passwordRef} name={namePassword} id='input-field-password' type="password" placeholder='******' htmlFor="input-field-password" form={form}/>
                    <InputForm label={labelConfirmedPassword}  name={nameconfirmPassword} id='input-field-confirm-password' type="password" placeholder='******' htmlFor="input-field-Confirm-password" form={form}/>
                        {passwordErrors && <TextError textError={passwordErrors}/>}
                        {confirmPassword && <TextError textError={confirmPassword}/>}
                        {tokenErrors && <TextError textError={tokenErrors}/>}
                    <ButtonForm className='mt-10' text={buttonText} form={form} isPending={isPending}/>
                </FieldGroup>
        </form>
    )
}