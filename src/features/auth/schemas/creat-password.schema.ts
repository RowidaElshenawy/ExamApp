import z from "zod";

export const creatPasswordSchema=z.object({
    password:z.string(),//.nonempty('Password is required'),
    confirmPassword:z.string()//.nonempty('Confirmed Password is required'),
})//.strict().refine((data) => data.password === data.confirmPassword, {
    //message: "Passwords do not match",
   // path: ["confirmPassword"],
//});