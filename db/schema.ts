import { boolean, pgEnum, pgTable, timestamp, uuid, varchar, text, primaryKey, uniqueIndex } from "drizzle-orm/pg-core";


export const salesStages = pgEnum('sales_stages', ['new', 'contacted', 'qualified', 'proposal', 'negotiation', 'won', 'lost', 'archived']);
export const conversationChannels = pgEnum('conversation_channels', ['email', 'whatsapp', 'note']);
export const messageDirections = pgEnum('message_directions', ['inbound', 'outbound']);

export const contactsTable = pgTable('contacts', {
    id: uuid('id').primaryKey().defaultRandom(),
    first_name: varchar({ length: 255 }).notNull(),
    last_name: varchar({ length: 255 }).notNull(),
    email: varchar({ length: 255 }).notNull().unique(),
    phone: varchar({ length: 255 }),
    is_client: boolean().notNull().default(false),
    is_provider: boolean().notNull().default(false),
    sales_stage: salesStages(),
    deleted_at: timestamp({ withTimezone: true }),
    created_at: timestamp({ withTimezone: true }).notNull().defaultNow(),
    updated_at: timestamp({ withTimezone: true }).notNull().defaultNow(),
})

export const tagsTable = pgTable('tags', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar({ length: 255 }).notNull().unique(),
  color: varchar({ length: 7 }),
  created_at: timestamp({ withTimezone: true }).notNull().defaultNow(),
});

export const contactTagsTable = pgTable('contact_tags', {
    contact_id: uuid('contact_id').notNull().references(() => contactsTable.id, { onDelete: 'cascade' }),
    tag_id: uuid('tag_id').notNull().references(() => tagsTable.id, { onDelete: 'cascade' }),
    assigned_at: timestamp({ withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    primaryKey({ columns: [table.contact_id, table.tag_id] }),
  ],
);

export const conversationsTable = pgTable('conversations', {
  id: uuid('id').primaryKey().defaultRandom(),
  contact_id: uuid('contact_id').notNull().references(() => contactsTable.id, { onDelete: 'cascade' }),
  channel: conversationChannels().notNull(),
  last_message_at: timestamp({ withTimezone: true }),
  created_at: timestamp({ withTimezone: true }).notNull().defaultNow(),
},
  (table) => [
    uniqueIndex('conversations_contact_channel_unique').on(table.contact_id, table.channel),
  ],);

export const messagesTable = pgTable('messages', {
  id: uuid('id').primaryKey().defaultRandom(),
  conversation_id: uuid('conversation_id').notNull().references(() => conversationsTable.id, { onDelete: 'cascade' }),
  direction: messageDirections().notNull(),
  body: text().notNull(),
  is_read: boolean().notNull().default(false),
  created_at: timestamp({ withTimezone: true }).notNull().defaultNow(),
});



