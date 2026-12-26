"use server";

import { createContactSchema } from "@/schema/schema";
import { createContact } from "../messages/service";

export async function createContactAction(input: unknown) {
  const parsed = createContactSchema.safeParse(input);
  if (!parsed.success) {
    return "Invalid input";
  }

  await createContact(parsed.data);
  return { ok: true as const };
}