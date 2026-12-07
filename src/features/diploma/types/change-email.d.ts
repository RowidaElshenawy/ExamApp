import { NextRequest } from "next/server"
import { changeEmailSchema } from "../schemas/change-email.schema"
import { UserRole } from "@/features/auth/types/user"
import { changePasswordSchema } from './../schemas/change-password.schema';

export type changeEmailField =z.infer<typeof changeEmailSchema>

export type EmailChangeStep="changeEmail"|"sentOtpToNewEmail"

export type changeEmailModalProps={
    setShowModal:(showModal:boolean)=>void;
}
export type changePasswordFields=z.infer<typeof changePasswordSchema>;
export type changePasswordProps={
    req:NextRequest;
    fields:changePasswordFields;
}

//OtpEmailChange
export type getOtpEmailChangeProps={
    req:NextRequest;
    otpNewEmail:string;
}

export type TOtpNewEmailChange={
    user: {
        id: string;
        username: string;
        email: string;
        phone: string;
        firstName: string;
        lastName: string
        profilePhoto: string|null;
        emailVerified: boolean;
        phoneVerified: boolean
        role: UserRole;
        createdAt: string
        updatedAt: string;
    }
}

export type OTPNewEmailChangeProps={
    setEmailChangeStep:(emailchangeStep:"changeEmail"|"sentOtpToNewEmail")=>void;
    newEmail:{
        newEmail:string
    };
    setShowModal:(showModal:boolean)=>void;
}
export type ChangeEmailFormProps = {
  setEmailChangeStep: React.Dispatch<React.SetStateAction<EmailChangeStep>>;
  setNewEmail: React.Dispatch<React.SetStateAction<string>>;
};