import { SubmitHandler } from "react-hook-form";
import { ValidationError } from "./api";
//Form
export type FormProps={
    form:UseFormReturn<T>;
    onSubmit:SubmitHandler<T>;
    error?:Error|null;
    isPending:boolean;
}
//EmailForm
export type EmailFormProps=FormProps & {
    emailRef?:React.RefObject<HTMLInputElement|null>;
    className?:string;
    setForgotPasswordSteps?:(forgotPasswordSteps:string)=>void;
    title?:string;
}

//PasswordForm
export type PasswordFormProps= FormProps &{
    passwordErrors:string|undefined;
    confirmPassword:string|undefined;
    passwordRef?:React.RefObject<HTMLInputElement|null>;
    labelPassword:string;
    labelConfirmedPassword:string;
    nameconfirmPassword:string;
    namePassword:string; 
    buttonText:string;
    tokenErrors?:string;
    title?:string;
    labelCurrentPassword?:string;
    nameCurrentPassword?:string;
}

//DiplomaButton
export type DiplomaButtonProps={
    handle?:()=>void;
    className:string;
    icon?:React.ReactNode;
    title:string;
    disabled?:boolean;
    type?:"button" | "reset" | "submit" | undefined;
    isActive?:boolean
}
//uncontrolled input
export type uncontrolledInputProps={
    label:string;
    value?:string;
    type:string;
    disabled?:boolean;
    readOnly?:boolean;
    className?:string;
}
export type DropdownMenuIconsProps = {
  trigger: ReactNode;
  children: ReactNode;
};