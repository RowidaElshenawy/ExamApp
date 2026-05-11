'use client'
import { VerifyOtpProps} from "@/features/auth/types/auth";
import VerifyOtpForm from "@/features/auth/components/register/verifyotp/verify-otp.form";
export default function VerifyOtp({email,setStep,setFocusEmail}:VerifyOtpProps) {
    const handleEdit=()=>{
    setStep("register")
    setFocusEmail(true)
    }
  
  return (
    <>
    <h2 className="text-blue-600 text-2xl font-bold font-inter mt-4 mb-2.5">Verify OTP</h2>
    <p className="text-md font-normal text-gray-500">Please enter the 6-digits code we have sent to:
        <span className="text-gray-800 font-medium">{email}.<button className="text-blue-600 mr-0.5" onClick={()=>handleEdit()}>Edit</button></span>
    </p>
    <VerifyOtpForm setStep={setStep} email={email}/>
    </>
  )
}
