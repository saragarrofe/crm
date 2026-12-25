import { Suspense } from "react";
import ContactsSection from "./components/ContactsSection";
import Counter from "./components/Counter";


export default function ContactsPage() {

  return (
    <div>
      <h1>Contacts Page</h1>
      <Suspense fallback={<div>Loading messages...</div>}>
        <Counter />
      </Suspense>
      <br />
      <Suspense fallback={<div>Loading contacts...</div>}>
        <ContactsSection />
      </Suspense>
    </div>
  );
}