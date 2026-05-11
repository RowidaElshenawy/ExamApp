import z from "zod";

export const profileSchema=z.object({
    username:z.string().nonempty('Username is required'),
    firstName:z.string().nonempty('Firstname is required'),
    lastName:z.string().nonempty('Lastname is required'),
    phone:z.string().nonempty('phone is required'),
}).strict()


