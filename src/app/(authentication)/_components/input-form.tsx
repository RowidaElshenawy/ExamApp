//controlled
'use client'
import { TInputeFormProps } from "@/features/auth/types/auth";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/shared/components/ui/field";
import { Input } from "@/shared/components/ui/input";
import { PhoneInput } from "@/shared/components/ui/input-phone";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Controller, FieldValues} from "react-hook-form";

export default function InputForm<T extends FieldValues>({name,id,type,placeholder,htmlFor,description,form,autoComplete,inputRef,label,className}:TInputeFormProps<T>) {
      const [showPassword,setShowPassword]=useState(false);
  return (
      <FieldGroup>
        <Controller name={name} control={form.control} render={({field,fieldState})=>(
          <Field data-invalid={fieldState.invalid}>
            {/* Label */}
              <FieldLabel className="text-gray-800 text-base font-medium" htmlFor={htmlFor}>{label}</FieldLabel>
              {/* Field */}
              {type==='password'?
              <div className="relative ">
                <Input className="placeholder-gray-400 placeholder:text-sm placeholder:font-normal px-2.5 py-3.5 rounded-none "
                  {...field}
                  aria-invalid={fieldState.invalid}
                  autoComplete={autoComplete}
                  id={id}
                  type={showPassword?"text":"password"}
                  placeholder={placeholder}
                  ref={(el) => {
                      field.ref(el);
                      if(inputRef && el)inputRef.current = el;
                  }}
                />
                <button className="absolute right-1 top-2/4 -translate-2/4 cursor-pointer text-gray-400" onClick={()=>setShowPassword(!showPassword)} >
                    {showPassword?<Eye size={18} /> :<EyeOff size={18} />}
                </button>
              </div>:type==='tel'?<PhoneInput className={className} value={field.value} onChange={field.onChange} aria-invalid={fieldState.invalid} autoComplete={autoComplete} type={type} placeholder={placeholder} id={id} />
                :<Input className={`placeholder-gray-400 placeholder:text-sm placeholder:font-normal px-2.5 py-3.5 rounded-none ${className}` }
                  {...field}
                  aria-invalid={fieldState.invalid}
                  autoComplete={autoComplete}
                  id={id}
                  type={type}
                  placeholder={placeholder}
                  ref={(el) => {
                      field.ref(el);
                      if(inputRef && el)inputRef.current = el;
                    }}
              />}
              {/* Error */}
              {fieldState.invalid&&(
                <FieldError errors={[fieldState.error]}/>
              )}
            {description&& <div className="text-blue-600 text-sm font-medium text-end pt-2.5 mb-6"><Link href="/forgot-password" className="no-underline">{description}</Link></div>}
          </Field>
        )}
        />   
      </FieldGroup>       
    
  )
}
