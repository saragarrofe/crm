import CreateContactForm from "../components/CreateContactForm";

export default function NewContactPage() {
  return (
    <div className="mx-auto max-w-3xl py-4">
      <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground">
        New contact
      </h1>
      <p className="mt-2 text-muted-foreground">
        Add a client or lead to assign them to your sales pipeline and start
        tracking their follow-up.
      </p>

      <div className="mt-6">
        <CreateContactForm />
      </div>
    </div>
  );
}
