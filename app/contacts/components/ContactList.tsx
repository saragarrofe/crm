import { Contact } from "@/types/contacts";

  interface Props {
    contacts: Contact[];
  }

export default function ContactsList({ contacts }: Props) {

    if (contacts.length === 0) {
        return (
            <div>
                <h1>No contacts found</h1>
            </div>
        );
    }


    return (
      <>
        {contacts.map(contact => (
          <div key={contact.id}>
            <p>{contact.firstName} {contact.lastName}</p>
            <p>Email: {contact.email}</p>
            {contact.phone && <p>Phone: {contact.phone}</p>}
            <p>Is Client: {contact.isClient ? 'Yes' : 'No'}</p>
            <p>Is Provider: {contact.isProvider ? 'Yes' : 'No'}</p>
            {contact.salesStage && <p>Sales Stage: {contact.salesStage}</p>}
          </div>
        ))}
      </>
    )
  }