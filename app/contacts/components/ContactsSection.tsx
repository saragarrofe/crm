import { getContacts } from "@/server/contacts/service";
import ContactsList from "./ContactList";


export default async function ContactsSection() {
      const data = await getContacts();
    
      return ( <ContactsList contacts={data} /> )
}