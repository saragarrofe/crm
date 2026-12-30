import z from "zod";
import { createContactSchema } from "@/schema/schema";

export interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string | null;
  isClient: boolean;
  isProvider: boolean;
  salesStage?: string | null;
}

export type ContactLookup = {
  id: string;
  deletedAt: Date | null;
};

export type CreateContactResult =
  | { ok: true }
  | { ok: false; reason: "email_taken" | "email_deleted" | "common_error" };

export type CreateContact = z.infer<typeof createContactSchema>;
export type NewContact = Omit<CreateContact, "phone"> & {
  phone?: string | null;
};
