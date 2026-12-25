import { getContacts } from "@/server/contacts/service";
import ContactsTable from "./ContactsTable";


export default async function ContactsSection() {
      const data = await getContacts();
    
      return ( <ContactsTable contacts={data} /> )
}