import { boolean, integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  phone: text("phone"),
  passwordHash: text("password_hash"),
  image: text("image"),
  role: text("role").notNull().default("customer"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const contactMessages = pgTable("contact_messages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const rentalRequests = pgTable("rental_requests", {
  id: serial("id").primaryKey(),
  accessorySlug: text("accessory_slug").notNull(),
  accessoryName: text("accessory_name").notNull(),
  quantity: integer("quantity").notNull(),
  eventDate: text("event_date").notNull(),
  eventType: text("event_type").notNull(),
  customerName: text("customer_name").notNull(),
  phone: text("phone").notNull(),
  notes: text("notes").notNull(),
  userId: integer("user_id"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const testimonials = pgTable("testimonials", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  neighborhood: text("neighborhood").notNull(),
  eventType: text("event_type").notNull(),
  rating: integer("rating").notNull(),
  message: text("message").notNull(),
  approved: boolean("approved").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const orderRequests = pgTable("order_requests", {
  id: serial("id").primaryKey(),
  itemType: text("item_type").notNull(),
  itemSlug: text("item_slug").notNull(),
  itemName: text("item_name").notNull(),
  priceLabel: text("price_label").notNull(),
  quantity: integer("quantity").notNull(),
  receptionMode: text("reception_mode").notNull(),
  deliveryAddress: text("delivery_address").notNull(),
  customerName: text("customer_name").notNull(),
  phone: text("phone").notNull(),
  notes: text("notes").notNull(),
  userId: integer("user_id"),
  status: text("status").notNull().default("pending"),
  totalAmount: text("total_amount"),
  paymentRef: text("payment_ref"),
  paymentMethod: text("payment_method"),
  paymentStatus: text("payment_status"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const orderPaymentProofs = pgTable("order_payment_proofs", {
  paymentRef: text("payment_ref").primaryKey(),
  fileName: text("file_name").notNull(),
  contentType: text("content_type").notNull(),
  data: text("data").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});
