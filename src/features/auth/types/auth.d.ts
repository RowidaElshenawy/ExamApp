import z from "zod";
import { User } from "./user";
import { loginSchema } from "../schemas/login.schema";
import { registerSchema } from "../schemas/register.schema";
import { OTPSchema } from "../schemas/otp.schema";
import { ControllerFieldState, Path, UseFormReturn } from "react-hook-form";
import { profileSchema } from "../schemas/profle.schema";
import { creatPasswordSchema } from "../schemas/creat-password.schema";
import { ErrorResponce } from "@/shared/types/api";
import { ValidationError } from "next/dist/compiled/amphtml-validator";
import { forgotPasswordSchema } from "../schemas/forgot-password.schema";
import { forgotPassword } from './../apis/forgot-password.api';
import { ResetPasswordSchema } from "../schemas/reset-password.schema";

//login
export type LoginFields=z.infer<typeof loginSchema>;

export interface LoginResponse{
    user:User;
    token:string;
}

export type TInputeFormProps<T extends FieldValues>={
  name:Path<T>;
  id:string;
  type:string;
  placeholder:string;
  htmlFor:string;
  description?:string;
  form:UseFormReturn<T>;
  autoComplete?:string;
  inputRef?: React.RefObject<HTMLInputElement|null>;
  label:string;
}
//register
export type RegisterFields=z.infer<typeof registerSchema>

export type Steps="register" | "otp" | "profile" | "password"

export type RegisterFormProps={
    setStep:(step:Steps)=>void;
    setEmail:(email:string)=>void;
    emailRef: React.RefObject<HTMLInputElement|null>;
    setFocusEmail:(focusEmail:boolean)=>void
}
//otp
export type VerifyOtpFields=z.infer<typeof OTPSchema>
export type verifyOtpReq={
    code:string;
    email:string;
}

export type VerifyOtpProps=VerifyOtpFormProps &{
    setFocusEmail:(focusEmail:boolean)=>void
}
export type VerifyOtpFormProps={
    setStep:(step:Steps)=>void;
    email:string;
}
export type InputOTPPatternProps={
    value: string;
    onChange: (value: string) => void;
    fieldState:ControllerFieldState;
}

//profile
export type profileSchemaFields=z.infer<typeof profileSchema>
export type TellUsMoreAboutYouProps={
    setStep:(step:Steps)=>void;
    setUserInfo:(user:UserInfo)=>void;
    email:string;
    errorRegister:ValidationError;
    paths:string[];
}

//creatPassword
export type creatPasswordSchemaFields=z.infer<typeof creatPasswordSchema>
export type registerActionProps={
    username: string,
    email: string,
    password: string,
    confirmPassword: string,
    firstName: string,
    lastName: string,
    phone: string
}

export type UserInfo=profileSchemaFields&{email:string}
export type CreatPasswordProps={
    userInfo:UserInfo;
    setStep:(step:Steps)=>void;
    paths:string[];
    setPaths:(paths:string[])=>void
    setErrorRegister: (error: ValidationError) => void;
}
//forgotPassword
export type ForgotPasswordField=z.infer<typeof forgotPasswordSchema>
export type ForgotPasswordSteps="forgotPassword"|"passwordResetSent"
export type ForgotPasswordFormProps={
    setForgotPasswordSteps:(forgotPasswordSteps:forgotPasswordSteps)=>void;
    setEmail:(email:string)=>void;
}
//PasswordResetSent
export type PasswordResetSentProps={
    email:string;
    setForgotPasswordSteps:(forgotPasswordSteps:forgotPasswordSteps)=>void;
}
export type ResetPasswordField=z.infer<typeof ResetPasswordSchema>
export type ResetPasswordReq=ResetPasswordField &{
    token:string;
}