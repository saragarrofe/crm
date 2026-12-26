import 'server-only'

import { db } from "@/db";
import { contactsTable } from "@/db/schema";
import { isNull } from "drizzle-orm";
import { NewContact } from '@/types/contacts';

export async function fetchContacts () {
    return await db.select({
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
    .orderBy(contactsTable.first_name, contactsTable.last_name, contactsTable.id);
}


export async function insertContact(contact: NewContact): Promise<void> {

    await db.insert(contactsTable).values({
        first_name: contact.firstName,
        last_name: contact.lastName,
        email: contact.email,
        phone: contact.phone,
    });

}
