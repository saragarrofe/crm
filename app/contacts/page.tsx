import { Suspense } from "react";
import ContactsSection from "./ContactsDataServer";



export default function ContactsPage() {

  return (
    <div>
      <h1>Contacts Page</h1>
      <Suspense fallback={<div>Loading contacts...</div>}>
        <ContactsSection />
      </Suspense>
    </div>
  );
}