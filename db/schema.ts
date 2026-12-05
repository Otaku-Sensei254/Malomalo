import {
  pgTable,
  uuid,
  text,
  timestamp,
  date,
  time,
  integer,
  boolean,
  numeric,
} from "drizzle-orm/pg-core";

export const reservations = pgTable("reservations", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email"),
  date: date("date").notNull(),
  time: time("time").notNull(),
  partySize: integer("party_size").notNull().default(2),
  specialRequests: text("special_requests"),
  status: text("status").notNull().default("pending"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const cateringInquiries = pgTable("catering_inquiries", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email"),
  eventType: text("event_type").notNull(),
  eventDate: date("event_date").notNull(),
  guestCount: integer("guest_count"),
  budget: text("budget"),
  details: text("details"),
  depositPaid: boolean("deposit_paid").notNull().default(false),
  status: text("status").notNull().default("new"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const menuItems = pgTable("menu_items", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  description: text("description"),
  isAvailable: boolean("is_available").notNull().default(true),
  sortOrder: integer("sort_order").default(0),
});

export const galleryImages = pgTable("gallery_images", {
  id: uuid("id").primaryKey().defaultRandom(),
  url: text("url").notNull(),
  caption: text("caption"),
  category: text("category").notNull(),
  sortOrder: integer("sort_order").default(0),
});

export const mpesaTransactions = pgTable("mpesa_transactions", {
  id: uuid("id").primaryKey().defaultRandom(),
  reference: text("reference").notNull(),
  phone: text("phone").notNull(),
  amount: numeric("amount", { precision: 10, scale: 2 }).notNull(),
  purpose: text("purpose").notNull(),
  relatedId: uuid("related_id"),
  status: text("status").notNull().default("pending"),
  mpesaReceipt: text("mpesa_receipt"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});
