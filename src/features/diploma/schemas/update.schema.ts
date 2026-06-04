import z from "zod";

export const updateProfileSchema=z.object({
    firstName:z.string().nonempty('Firstname is required'),
    lastName:z.string().nonempty('Lastname is required'),
    phone:z.string().nonempty('phone is required'),
}).strict()
