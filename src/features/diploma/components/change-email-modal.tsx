import RegisterForm from "@/features/auth/components/register/register.form"
import {
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/shared/components/ui/alert-dialog"
import ChangeEmailForm from "./change-email.form"
import { X } from "lucide-react"
import { useState } from "react"
import { changeEmailModalProps, EmailChangeStep } from "../types/change-email"
import OTPNewEmailChange from "./otp-new-email.form"


export function ChangeEmailModal({setShowModal}:changeEmailModalProps) {
  const[emailChangeStep,setEmailChangeStep]=useState<EmailChangeStep>("changeEmail")
  const[newEmail,setNewEmail]=useState<string>("")
  return (

      <AlertDialogContent>
        <AlertDialogHeader className="w-full">
          <AlertDialogTitle >
            {/* multistep indicator */}
            Change Email
          </AlertDialogTitle>
          {emailChangeStep==="changeEmail" &&
          <AlertDialogDescription>
            Enter your new email
          </AlertDialogDescription>}
        </AlertDialogHeader>
        {/* content */}
        {/* //step1 */}
        {emailChangeStep==="changeEmail" && <ChangeEmailForm setEmailChangeStep={setEmailChangeStep} setNewEmail={setNewEmail}/> }
        {/* step2 */}
        {emailChangeStep==="sentOtpToNewEmail"&& newEmail &&<OTPNewEmailChange setEmailChangeStep={setEmailChangeStep} newEmail={{newEmail}} setShowModal={setShowModal}/>}
        {/* <OTPNewEmailChange setEmailChangeStep={setEmailChangeStep} /> */}
        <AlertDialogFooter className="absolute right-3.5 top-3.5 ">
          <AlertDialogCancel><X /></AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>

  )
}
