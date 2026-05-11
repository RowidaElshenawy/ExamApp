import z from "zod";

export const OTPSchema =z.object({
    code:z.string().min(6,"OTP must be 6 digits").max(6,"OTP must be 6 digits")
}).strict();

