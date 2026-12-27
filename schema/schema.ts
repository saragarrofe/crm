import { z } from "zod";

export const createContactSchema = z.object({
    firstName: z.string().trim().min(1, "First name is required").max(255, "First name must be less than 255 characters"),
    lastName: z.string().trim().min(1, "Last name is required").max(255, "Last name must be less than 255 characters"),
    email: z.string().trim().toLowerCase().pipe(z.email("Email no válido")),
    phone: z.string().trim().max(20, "Phone number must be less than 20 characters").optional(),
})