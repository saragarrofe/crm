import 'server-only'

import { fetchContacts } from "./fetchers";

export async function getContacts () {
    return await fetchContacts();
}