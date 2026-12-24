import { getContacts } from "@/server/contacts/service";
import ContactsList from "./components/ContactList";


export default async function ContactsSection() {
      const data = await getContacts();
    
      return ( <ContactsList contacts={data} /> )
}