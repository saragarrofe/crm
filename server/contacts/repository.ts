import "server-only";

import { db } from "@/db";
import { contactsTable } from "@/db/schema";
import { eq, isNull } from "drizzle-orm";
import { ContactLookup, NewContact } from "@/types/contacts";

export async function fetchContacts() {
  return await db
    .select({
      id: contactsTable.id,
      firstName: contactsTable.first_name,
      lastName: contactsTable.last_name,
      email: contactsTable.email,
      phone: contactsTable.phone,
      isClient: contactsTable.is_client,
      isProvider: contactsTable.is_provider,
      salesStage: contactsTable.sales_stage,
    })
    .from(contactsTable)
    .where(isNull(contactsTable.deleted_at))
    .orderBy(
      contactsTable.first_name,
      contactsTable.last_name,
      contactsTable.id,
    );
}

export async function findContactByEmail(
  email: string,
): Promise<ContactLookup | null> {
  const [contact] = await db
    .select({
      id: contactsTable.id,
      deletedAt: contactsTable.deleted_at,
    })
    .from(contactsTable)
    .where(eq(contactsTable.email, email))
    .limit(1);

  return contact ?? null;
}

export async function insertContact(
  contact: NewContact,
): Promise<{ id: string } | null> {
  const [contactCreated] = await db
    .insert(contactsTable)
    .values({
      first_name: contact.firstName,
      last_name: contact.lastName,
      email: contact.email,
      phone: contact.phone,
    })
    .onConflictDoNothing({ target: contactsTable.email })
    .returning({ id: contactsTable.id });

  return contactCreated ?? null;
}

export async function clearDeletedAt(
  id: string,
): Promise<{ id: string } | null> {
  const [contact] = await db
    .update(contactsTable)
    .set({ deleted_at: null, updated_at: new Date() })
    .where(eq(contactsTable.id, id))
    .returning({ id: contactsTable.id });

  return contact ?? null;
}
