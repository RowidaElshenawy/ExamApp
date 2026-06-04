import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/shared/components/ui/field"
import { Input } from "@/shared/components/ui/input"
import { uncontrolledInputProps } from "@/shared/types/custom-ui"

export default function UncontrolledInput({label,value,type,disabled,readOnly,className}:uncontrolledInputProps) {
  return (
    <Field>
      <FieldLabel htmlFor={`input-field-${label}`}>{label}</FieldLabel>
      <Input
        id={`input-field-${label}`}
        type={type}
        value={value}
        disabled={disabled}
        readOnly={readOnly}
        className={`rounded-none ${className}`}
      />
    </Field>
  )
}
