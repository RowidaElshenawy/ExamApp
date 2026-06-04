import z from "zod";

export const changePasswordSchema=z.object({
    currentPassword:z.string(),//.nonempty('Current Password is required')
    newPassword:z.string(),//.nonempty('Password is required'),
    confirmPassword:z.string()//.nonempty('Confirmed Password is required'),
})//.strict().refine((data) => data.password === data.confirmPassword, {
    //message: "Passwords do not match",
   // path: ["confirmPassword"],
//});


