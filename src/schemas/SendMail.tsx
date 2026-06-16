import z from "zod";

// type FormData = {
//     name: string;
//     email: string;
//     message: string;
// }


export const formSchema = z.object({
    name: z.string().min(1, "Required field"),
    email: z.email("Incorrect email address"),
    message: z.string().min(10, "Minimum 10 characters"),
})