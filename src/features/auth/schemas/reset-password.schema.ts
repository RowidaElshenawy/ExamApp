import z from "zod";

export const ResetPasswordSchema=z.object({
    newPassword:z.string(),//.nonempty('New Password is required'),
    confirmPassword:z.string()//.nonempty('Confirmed Password is required')
}).strict()//.refine((data) => data.newPassword === data.confirmPassword, {
//     message: "Passwords do not match",
//     path: ["confirmPassword"],
// });