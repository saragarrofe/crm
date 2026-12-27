"use server";

import { createContactSchema } from "@/schema/schema";
import { createContact } from "./service";

export async function createContactAction(input: unknown) {
  const parsed = createContactSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false as const, message: "Revisa los datos del formulario" };
  }

  await createContact(parsed.data);
  return { ok: true as const, message: "Contacto creado correctamente" };
}