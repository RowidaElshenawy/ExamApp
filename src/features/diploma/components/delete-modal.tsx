import { Trash2Icon, TriangleAlert } from "lucide-react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/shared/components/ui/alert-dialog"
import { Button } from "@/shared/components/ui/button"
import { X } from "lucide-react"
import useDeleteAccount from "../hooks/use-delete-account"
import TextError from "@/shared/components/custom-ui/text-error"
import { useSession } from "next-auth/react"
type DeleteAccountModalProps = {
  setShowDeleteAccountModal: React.Dispatch<React.SetStateAction<boolean>>;
};
export function DeleteAccountModal({setShowDeleteAccountModal}: DeleteAccountModalProps) {
    const session=useSession()
    const {mutate:deleteAccountMutate,error,isPending}=useDeleteAccount() 
    const handleClick=(e:React.MouseEvent<HTMLButtonElement>)=>{e.preventDefault();
        if(session?.data?.user.role !=="SUPERADMIN"){
          deleteAccountMutate(undefined,{
            onSuccess:(data)=>{
                setShowDeleteAccountModal(false)
            },
           
          })
        }
    };
  return (
      <AlertDialogContent size="md">
         <AlertDialogCancel className="absolute right-3.5 top-3.5 "><X /></AlertDialogCancel>
        <AlertDialogHeader className="my-13.5 ">
          <AlertDialogMedia className="bg-red-50 w-27.5 h-27.5 rounded-full  mb-0 text-destructive dark:bg-destructive/20 dark:text-destructive">
            <div className="bg-red-100 w-20 h-20 rounded-full flex justify-center items-center">
                <TriangleAlert size={50} />
            </div>
          </AlertDialogMedia>
          <AlertDialogTitle className="text-start mt-7.5 mb-2.5 text-lg font-medium text-red-600 font-geist-mono">Are you sure you want to delete your account?</AlertDialogTitle>
          <AlertDialogDescription className="my-0 text-gray-500 text-sm font-normal font-geist-mono">
           This action is permanent and cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        {error && <TextError textError={error.message}/>}
        <AlertDialogFooter className="max-sm:items-center  font-geist-mono font-medium text-sm py-6 px-14 bg-gray-50 border border-t-gray-200 gap-2.5 ">
          <AlertDialogCancel className="bg-gray-200 text-gray-800 w-54.25 h-11.5 py-3.5 " >Cancel</AlertDialogCancel>
          <AlertDialogAction disabled={isPending} onClick={(e)=>handleClick(e)} className="bg-red-600 w-54.25 h-11.5 py-3.5 rounded-none" >Yes, delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
  )
}
