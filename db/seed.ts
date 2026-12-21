import "dotenv/config";
import { reset } from "drizzle-seed";
import * as schema from "./schema";
import { db } from "./client";

function findOrThrow<T>(
  items: T[],
  predicate: (item: T) => boolean,
  description: string
): T {
  const item = items.find(predicate);

  if (item === undefined) {
    throw new Error(`No se encontró ${description}`);
  }

  return item;
}

async function main() {
  await reset(db, {
    contactsTable: schema.contactsTable,
    tagsTable: schema.tagsTable,
  });

  console.log("Database reset completed.");

  const tags = await db.insert(schema.tagsTable)
    .values([
      { name: "vip", color: "#D4AF37" },
      { name: "proveedor", color: "#4A90D9" },
      { name: "frio", color: null },
    ])
    .returning();

  const contacts = await db.insert(schema.contactsTable)
    .values([
      {
        first_name: "Ana",
        last_name: "García",
        email: "ana@example.com",
        is_client: true,
        is_provider: false,
        sales_stage: "qualified",
        created_at: new Date("2026-08-01T10:00:00Z"),
      },
      {
        first_name: "Bruno",
        last_name: "López",
        email: "bruno@example.com",
        is_client: false,
        is_provider: true,
        sales_stage: null,
        created_at: new Date("2026-12-10T09:00:00Z"),
      },
      {
        first_name: "Carla",
        last_name: "Ruiz",
        email: "carla@example.com",
        is_client: true,
        is_provider: true,
        sales_stage: "won",
        created_at: new Date("2026-12-12T09:00:00Z"),
      },
      {
        first_name: "David",
        last_name: "Santos",
        email: "david@example.com",
        is_client: false,
        is_provider: false,
        sales_stage: null,
        created_at: new Date("2026-12-10T09:00:00Z"),
      },
      {
        first_name: "Elena",
        last_name: "Martín",
        email: "elena@example.com",
        is_client: true,
        is_provider: false,
        sales_stage: "contacted",
        created_at: new Date("2026-12-15T09:00:00Z"),
        deleted_at: new Date("2026-12-18T10:00:00Z"),
      },
    ])
    .returning();

  const ana = findOrThrow(
    contacts, c => c.first_name === "Ana", "el contacto Ana"
  );

  const bruno = findOrThrow(
    contacts, c => c.first_name === "Bruno", "el contacto Bruno"
  );

  const carla = findOrThrow(
    contacts, c => c.first_name === "Carla", "el contacto Carla"
  );

  const david = findOrThrow(
    contacts, c => c.first_name === "David", "el contacto David"
  );

  const elena = findOrThrow(
    contacts, c => c.first_name === "Elena", "el contacto Elena"
  );

  const vip = findOrThrow(
    tags, t => t.name === "vip", "la etiqueta vip"
  );

  const proveedor = findOrThrow(
    tags, t => t.name === "proveedor", "la etiqueta proveedor"
  );

  await db.insert(schema.contactTagsTable)
    .values([
      { contact_id: ana.id, tag_id: vip.id },
      { contact_id: bruno.id, tag_id: proveedor.id },
      { contact_id: carla.id, tag_id: vip.id },
      { contact_id: carla.id, tag_id: proveedor.id },
    ]);

  const conversations = await db.insert(schema.conversationsTable)
    .values([
      {
        contact_id: ana.id,
        channel: "whatsapp",
        created_at: new Date("2026-12-17T09:00:00Z"),
        last_message_at: new Date("2026-12-17T10:00:00Z"),
      },
      {
        contact_id: ana.id,
        channel: "email",
        created_at: new Date("2026-08-02T09:00:00Z"),
        last_message_at: new Date("2026-12-16T10:00:00Z"),
      },
      {
        contact_id: bruno.id,
        channel: "email",
        created_at: new Date("2026-12-15T09:00:00Z"),
        last_message_at: new Date("2026-12-15T10:00:00Z"),
      },
      {
        contact_id: carla.id,
        channel: "whatsapp",
        created_at: new Date("2026-12-18T09:00:00Z"),
        last_message_at: new Date("2026-12-18T11:00:00Z"),
      },
      {
        contact_id: david.id,
        channel: "note",
        created_at: new Date("2026-12-11T09:00:00Z"),
        last_message_at: null,
      },
      {
        contact_id: elena.id,
        channel: "whatsapp",
        created_at: new Date("2026-12-18T08:00:00Z"),
        last_message_at: new Date("2026-12-18T09:00:00Z"),
      },
    ])
    .returning();

  function getConversationId(
    contactId: string,
    channel: "email" | "whatsapp" | "note"
  ): string {
    return findOrThrow(
      conversations,
      c => c.contact_id === contactId && c.channel === channel,
      `la conversación ${channel} del contacto ${contactId}`
    ).id;
  }

  const anaWhatsappId = getConversationId(ana.id, "whatsapp");
  const anaEmailId = getConversationId(ana.id, "email");
  const brunoEmailId = getConversationId(bruno.id, "email");
  const carlaWhatsappId = getConversationId(carla.id, "whatsapp");
  const elenaWhatsappId = getConversationId(elena.id, "whatsapp");

  await db.insert(schema.messagesTable)
    .values([
      {
        conversation_id: anaWhatsappId,
        direction: "inbound",
        body: "Hola, ¿tenéis disponibilidad?",
        is_read: false,
        created_at: new Date("2026-12-17T10:00:00Z"),
      },
      {
        conversation_id: anaEmailId,
        direction: "inbound",
        body: "Me gustaría solicitar un presupuesto.",
        is_read: true,
        created_at: new Date("2026-08-02T10:00:00Z"),
      },
      {
        conversation_id: anaEmailId,
        direction: "outbound",
        body: "Te envío el presupuesto solicitado.",
        is_read: true,
        created_at: new Date("2026-12-16T10:00:00Z"),
      },
      {
        conversation_id: brunoEmailId,
        direction: "outbound",
        body: "Gracias por contactar con nosotros.",
        is_read: true,
        created_at: new Date("2026-12-15T10:00:00Z"),
      },
      {
        conversation_id: carlaWhatsappId,
        direction: "inbound",
        body: "Hola, tengo una consulta.",
        is_read: false,
        created_at: new Date("2026-12-18T10:00:00Z"),
      },
      {
        conversation_id: carlaWhatsappId,
        direction: "inbound",
        body: "También quería consultar el precio.",
        is_read: false,
        created_at: new Date("2026-12-18T11:00:00Z"),
      },
      {
        conversation_id: elenaWhatsappId,
        direction: "inbound",
        body: "Hola, ¿podemos hablar?",
        is_read: false,
        created_at: new Date("2026-12-18T09:00:00Z"),
      },
    ]);

  console.log("Seed completed successfully.");
}

main().catch(error => {
  console.error("Error during database seeding:", error);
  process.exitCode = 1;
});