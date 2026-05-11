'use client'
import { Field, FieldLabel } from "@/shared/components/ui/field";
import { Input } from "@/shared/components/ui/input";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
type TInputeFormProps={
  name:string;
  id:string;
  type:string;
  placeholder:string;
  htmlFor:string;
}

export default function InputPassword() {
    const [showPassword,setShowPassword]=useState(false)
  return (
     <Field >
          <FieldLabel className="text-gray-800 text-base font-medium" >Password</FieldLabel>
          <div className="relative bg-amber-700">
            <Input className="placeholder-gray-400 placeholder:text-base placeholder:font-normal px-2.5 py-3.5 "
            //   id={id}
              type={showPassword?"text":"password"}
            //   placeholder={placeholder}
            />
            <button className="absolute right-1 top-2/4 -translate-2/4 cursor-pointer" onClick={()=>setShowPassword(!showPassword)} >
                {showPassword?<Eye /> :<EyeOff />}
            </button>
          </div>
      </Field>
  )
}
