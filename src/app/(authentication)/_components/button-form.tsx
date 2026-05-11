import { Button } from "@/shared/components/ui/button";
import { Field, FieldDescription } from "@/shared/components/ui/field";
import Link from "next/link";
import { FieldValues, UseFormReturn } from "react-hook-form";
type TButtonFormProps<T extends FieldValues>={
    text?:string;
    description?:string;
    textLink?:string;
    href?:string;
    icon?:React.ReactNode;
    className?:string;
    form?:UseFormReturn<T>;
    isPending?:boolean;
    time?:number;
    status?:boolean;
}
export default function ButtonForm<T extends FieldValues>({text,description,textLink,href,icon,className,form,isPending,time,status}:TButtonFormProps<T>) {
  return (
    <Field className=' flex flex-col gap-9'>
        {text&&<Button type="submit" disabled={isPending||(form?.formState.isSubmitted && !form?.formState.isValid && status)||time===0} className={`bg-blue-600 rounded-none hover:bg-blue-700 hover:text-white transition-all duration-300 ${className}`}>{text}{icon && <span>{icon}</span>}</Button>}
        {href&&<FieldDescription className='text-center'>{description}<Link className='text-blue-600 no-underline' href={href}>{textLink}</Link> </FieldDescription>}
    </Field>
  )
}
// (form.formState.isSubmitted && !form.formState.isValid)