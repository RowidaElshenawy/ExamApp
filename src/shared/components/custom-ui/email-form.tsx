import ButtonForm from "@/app/(authentication)/_components/button-form";
import InputForm from "@/app/(authentication)/_components/input-form";
import { EmailFormProps } from "@/shared/types/custom-ui";
import { ChevronRight, CircleX } from "lucide-react";
import TextError from "./text-error";

export default function EmailForm({form,onSubmit,error,isPending,emailRef,title,name}:EmailFormProps){
    // console.log()
    return(
        <form onSubmit={form.handleSubmit(onSubmit)}  className="mt-4">
            <div className={title==="changeEmailForm"?"px-9":""}>
                <InputForm label="Email" name={name} type="email"  id="input-field-email" placeholder="user@example.com" htmlFor="input-field-email" form={form} autoComplete="email"  inputRef={emailRef}></InputForm>
                {/* {error && <p className="text-sm text-red-600 font-normal bg-red-50 border border-red-600 p-2.5 text-center relative mt-4"><CircleX size={18} className="absolute left-1/2 top-0 -translate-y-1/2 -translate-x-1/2"/>{error.message}</p>} */}
                {error && <TextError textError={error.message}/>}
            </div>
            {title==="changeEmailForm"?<div className="bg-gray-50 border-gray-200 p-6 border-t mt-11"><ButtonForm form={form} isPending={isPending}  text='Next' icon={<ChevronRight />} className=" py-3.5 bg-blue-600 "/></div>
            :<ButtonForm href="/login" text='Next' icon={<ChevronRight />} description='Already have an account?' textLink='Login' form={form} isPending={isPending} className="mt-10 "/>}
        </form>
    )
}