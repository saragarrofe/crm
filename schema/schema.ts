import { z } from "zod";


export const SalesStage = z.enum(['new', 'contacted', 'qualified', 'proposal', 'negotiation', 'won', 'lost', 'archived']);

export const createContactSchema = z.object({
    firstName: z.string(),
    lastName: z.string(),
    email: z.string().trim().toLowerCase().pipe(z.email("Email no válido")),
    phone: z.string().optional(),
})