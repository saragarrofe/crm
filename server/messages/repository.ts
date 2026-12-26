import 'server-only'

import { db } from "@/db";
import { contactsTable, conversationsTable, messagesTable } from "@/db/schema";

import { and, count, eq, isNull } from "drizzle-orm";


export async function fetchUnreadInboundMessagesCount() {
const [result] = await db
  .select({ total: count() })
  .from(messagesTable)
  .innerJoin(conversationsTable, eq(messagesTable.conversation_id, conversationsTable.id))
  .innerJoin(contactsTable, eq(conversationsTable.contact_id, contactsTable.id))
  .where(
    and(
      eq(messagesTable.direction, "inbound"),
      eq(messagesTable.is_read, false),
      isNull(contactsTable.deleted_at)
    )
  );

return result.total
}