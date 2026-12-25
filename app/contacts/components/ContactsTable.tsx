import { Contact } from "@/types/contacts";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface Props {
  contacts: Contact[];
}

export default function ContactsTable({ contacts }: Props) {
  if (contacts.length === 0) {
    return <p className="text-muted-foreground">No contacts found</p>;
  }

  return (
    <Table>
      <TableCaption>A list of your contacts.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Phone</TableHead>
          <TableHead>Type</TableHead>
          <TableHead>Sales stage</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {contacts.map((contact) => (
          <TableRow key={contact.id}>
            <TableCell className="font-medium">
              {contact.firstName} {contact.lastName}
            </TableCell>
            <TableCell>{contact.email}</TableCell>
            <TableCell>
              {contact.phone ?? (
                <span className="text-muted-foreground">—</span>
              )}
            </TableCell>
            <TableCell className="space-x-1">
              {contact.isClient && <Badge>Client</Badge>}
              {contact.isProvider && (
                <Badge variant="secondary">Provider</Badge>
              )}
            </TableCell>
            <TableCell>
              {contact.salesStage ? (
                <Badge variant="outline">{contact.salesStage}</Badge>
              ) : (
                <span className="text-muted-foreground">—</span>
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
