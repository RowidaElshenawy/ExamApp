"use client"

import { InputOTPPatternProps } from "@/features/auth/types/auth"
import { Field, FieldLabel } from "@/shared/components/ui/field"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/shared/components/ui/input-otp"
import { REGEXP_ONLY_DIGITS } from "input-otp"

export function InputOTPPattern({value,onChange,fieldState}:InputOTPPatternProps) {
  return (
    <Field className="w-fit mt-6" data-invalid={fieldState.invalid}>
      <InputOTP id="digits-only" maxLength={6} pattern={REGEXP_ONLY_DIGITS} aria-invalid={fieldState.invalid} value={value} onChange={onChange}>
        <InputOTPGroup className="gap-5">
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
    </Field>
  )
}

