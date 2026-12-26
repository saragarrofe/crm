import 'server-only'

import { fetchUnreadInboundMessagesCount } from "./repository";
import { insertContact } from '../contacts/repository';
import { CreateContact } from '@/types/contacts';

export async function getUnreadInboundMessagesCount() {
    return await fetchUnreadInboundMessagesCount();
}

export async function createContact(data: CreateContact) {
  await insertContact({ ...data, phone: data.phone ?? null });
}