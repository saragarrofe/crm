import "server-only";

import {
  clearDeletedAt,
  fetchContacts,
  findContactByEmail,
  insertContact,
} from "./repository";
import { CreateContact, CreateContactResult } from "@/types/contacts";

export async function getContacts() {
  return await fetchContacts();
}

export async function createContact(
  data: CreateContact,
): Promise<CreateContactResult> {
  const created = await insertContact({ ...data, phone: data.phone || null });

  if (created) return { ok: true };

  const existing = await getContactByEmail(data.email);

  if (!existing) {
    return {
      ok: false,
      reason: "common_error",
    };
  }

  return {
    ok: false,
    reason: existing.deletedAt !== null ? "email_deleted" : "email_taken",
  };
}

export async function getContactByEmail(email: string) {
  return await findContactByEmail(email);
}

export async function restoreContact(email: string) {
  const contact = await getContactByEmail(email);

  if (!contact) {
    return null;
  }

  if (contact.deletedAt === null) {
    return null;
  }

  return await clearDeletedAt(contact.id);
}
