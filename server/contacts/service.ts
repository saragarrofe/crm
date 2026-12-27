import 'server-only'

import { fetchContacts, insertContact } from "./repository";
import { CreateContact } from '@/types/contacts';

export async function getContacts () {
    return await fetchContacts();
}

export async function createContact(data: CreateContact) {
  await insertContact({ ...data, phone: data.phone || null });
}