import { contacts } from "@/server/contacts/fetchers";

export function getContacts () {
    return contacts();
}