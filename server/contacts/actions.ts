"use server";

import { createContactSchema } from "@/schema/schema";
import { createContact, restoreContact } from "./service";
import { revalidatePath } from "next/cache";

type ActionResults =
  | { ok: true; message: string }
  | { ok: false; message: string; field?: "email"; canRestore?: boolean };

const errorMessages = {
  email_taken: "A contact with this email already exists",
  email_deleted: "This email belongs to a deleted contact",
  common_error: "Could not create the contact",
};

export async function createContactAction(
  input: unknown,
): Promise<ActionResults> {
  const parsed = createContactSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false as const, message: "Please check the form data" };
  }

  const result = await createContact(parsed.data);

  if (!result.ok) {
    return {
      ok: false,
      message: errorMessages[result.reason],
      field: result.reason === "common_error" ? undefined : "email",
      canRestore: result.reason === "email_deleted",
    };
  }
  revalidatePath("/contacts");
  return { ok: true as const, message: "Contact created successfully" };
}

export async function restoreContactAction(
  email: string,
): Promise<ActionResults> {
  const parsed = createContactSchema.shape.email.safeParse(email);

  if (!parsed.success) {
    return { ok: false as const, message: "Invalid email." };
  }

  const contact = await restoreContact(parsed.data);

  if (!contact) {
    return { ok: false, message: "Contact not found" };
  }

  revalidatePath("/contacts");
  return { ok: true, message: "Contact restored" };
}
