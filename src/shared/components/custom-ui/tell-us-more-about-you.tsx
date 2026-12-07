'use client'
import { FieldGroup } from "@/shared/components/ui/field";
import InputForm from "../../../app/(authentication)/_components/input-form";
import ButtonForm from "../../../app/(authentication)/_components/button-form";
import { ChevronRight, PencilLine } from "lucide-react";
import {  TellUsMoreAboutYouProps } from "@/features/auth/types/auth";
import DiplomaButton from "@/features/diploma/components/diploma-button";
import UncontrolledInput from "./uncontrolledInput";
import { useSession } from "next-auth/react";
import TextError from "./text-error";
import { ChangeEmailModal } from "@/features/diploma/components/change-email-modal";
import { } from "radix-ui";
import { AlertDialogTrigger, AlertDialog } from "@/shared/components/ui/alert-dialog";
import { Button } from "@/shared/components/ui/button"
import { useState } from "react";
import { DeleteAccountModal } from "@/features/diploma/components/delete-modal";
import useDeleteAccount from "@/features/diploma/hooks/use-delete-account";



export default function TellUsMoreAboutYou({form,onSubmit,firstNameRef,lastNameRef,firstNameError,lastNameError,usernameRef,usernameError,title,email,userName,phoneError,globalError}:TellUsMoreAboutYouProps) {
    // const{form ,onSubmit,firstNameRef,lastNameRef,firstNameError,lastNameError,usernameRef,usernameError}=useAuthMoreAboutYou({setStep,setUserInfo,email,errorRegister,paths})
    const {data:session}=useSession()
    const firstName=session?.user.firstName
    const [showModal,setShowModal]=useState(false)
    const[showDeleteAccountModal,setShowDeleteAccountModal]=useState(false)
  return (
    <>
       {title=== "userInfo" && <h2 className="text-blue-600 text-2xl font-bold font-inter mt-4 mb-2.5">Tell us more about you</h2>}
        <form onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
                <span>{firstName}</span>
                <div className="flex gap-5">
                    <InputForm className={title==="userAccount"?"placeholder:text-gray-800 ":""} label="First name"  inputRef={firstNameRef}  name="firstName" id="input-field-firstname" type="text" placeholder="Ahmed" htmlFor="input-field-firstname" form={form}/>
                    <InputForm className={title==="userAccount"?"placeholder:text-gray-800":""}  label="Last name" inputRef={lastNameRef} name="lastName" id="input-field-lastname" type="text" placeholder="Abdullah" htmlFor="input-field-lastname" form={form}/>
                </div>
                <div>
                    {firstNameError && <p className="text-red-600 text-md">{ firstNameError}</p>}
                    {lastNameError&& <p className="text-red-600 text-md">{lastNameError}</p>}
                </div>
                {title==="userAccount"?<UncontrolledInput label="Username" value={userName ??""} type="text" disabled className="bg-gray-100 border border-gray-200 text-gray-600"/>
                :<InputForm label="Username" inputRef={usernameRef} name="username" id="input-field-username" type="text" placeholder="user123" htmlFor="input-field-username" form={form} />}
                {usernameError&& <p className="text-red-600 text-md">{usernameError}</p>}
                {title==="userAccount" &&
                    <div> 
                        {/* modalButton */}
                        {/* <AlertDialogTrigger > */}
                                <span onClick={()=>setShowModal(true)} className="cursor-pointer text-blue-600 text-sm font-medium flex gap-1.5 justify-end mb-1.5"><PencilLine size={16} />Change</span>
                        {/* </AlertDialogTrigger> */}
                        <UncontrolledInput label="Email" type="email" value={email ?? ""} readOnly/>
                    </div>
                }
                <InputForm className={title==="userAccount"?"placeholder:text-gray-800":""} label="Phone" name="phone" id="input-field-phone" type="tel" placeholder="1012345678" htmlFor="input-field-phone" form={form} />
                {phoneError &&  <p className="text-red-600 text-md">{phoneError}</p>}
                {globalError && <TextError textError={globalError}/>}
                {title==="userInfo" ?<ButtonForm className='text-gray-800 bg-blue-50 border border-blue-600 gap-2.5 ' text='Next' icon={<ChevronRight />} form={form}/>
                    :<div className="text-sm font-medium flex justify-center  gap-3.5 pt-4">
                         {/* modal delete button */}
                        <DiplomaButton handle={()=>setShowDeleteAccountModal(!showDeleteAccountModal)} className="bg-red-50 text-red-600 text-sm font-medium  " title="Delete My Account"/>
                        <DiplomaButton type="submit"  className="bg-blue-600 text-white text-sm font-medium  " title="Save Changes" />
                    </div>}
            </FieldGroup>
        </form>
        {/* modal */}
        <AlertDialog open={showModal} onOpenChange={setShowModal} >               
            <ChangeEmailModal setShowModal={setShowModal}/>
        </AlertDialog>
        {/* delete Account Modal */}
         <AlertDialog open={showDeleteAccountModal} onOpenChange={setShowDeleteAccountModal} >               
            <DeleteAccountModal setShowDeleteAccountModal={setShowDeleteAccountModal}/>
        </AlertDialog>
    </>
  )
}
