import { getContacts } from "@/server/contacts/service";



export default async function ContactsPage() {

  const data = await getContacts();

  if(data.length === 0) {
    return (
      <div>
        <h1>No contacts found</h1>
      </div>
    );
  }
  
  return (
    <div>
      <h1>Contacts Page</h1>
      {data.map(contact => (
        <div key={contact.id}>
          <p>{contact.firstName} {contact.lastName}</p>
          <p>Email: {contact.email}</p>
          <p>Phone: {contact.phone}</p>
          <p>Is Client: {contact.isClient ? 'Yes' : 'No'}</p>
          <p>Is Provider: {contact.isProvider ? 'Yes' : 'No'}</p>
          <p>Sales Stage: {contact.salesStage}</p>
        </div>
      ))}
    </div>
  );
}