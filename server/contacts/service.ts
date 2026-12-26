import 'server-only'

import { fetchContacts } from "./repository";

export async function getContacts () {
    return await fetchContacts();
}