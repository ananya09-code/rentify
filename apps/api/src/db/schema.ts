import {
  pgTable,
  pgEnum,
  uuid,
  text,
  numeric,
  timestamp,
} from "drizzle-orm/pg-core";

import { user } from "./auth-schema.js";

export const tenantProfiles = pgTable("tenant_profiles", {
  id: uuid("id").primaryKey().defaultRandom(),

  userId: text("user_id")
    .notNull()
    .unique()
    .references(() => user.id, { onDelete: "cascade" }),

  description: text("description"),
  phoneNumber: text("phone_number"),

  createdAt: timestamp("created_at").defaultNow().notNull(),

  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});

export const landlordProfiles = pgTable("landlord_profiles", {
  id: uuid("id").primaryKey().defaultRandom(),

  userId: text("user_id")
    .notNull()
    .unique()
    .references(() => user.id, { onDelete: "cascade" }),

  description: text("description"),
  phoneNumber: text("phone_number"),

  createdAt: timestamp("created_at").defaultNow().notNull(),

  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});

// Property status
export const propertyStatus = pgEnum("property_status", [
  "draft",
  "published",
  "rented",
  "archived",
]);

// Properties
export const properties = pgTable("properties", {
  id: uuid("id").primaryKey().defaultRandom(),

  landlordId: text("landlord_id")
    .notNull()
    .references(() => landlordProfiles.userId, {
      onDelete: "cascade",
    }),

  title: text("title").notNull(),
  description: text("description"),

  status: propertyStatus("status").default("draft").notNull(),

  address: text("address").notNull(),

  price: numeric("price", {
    precision: 12,
    scale: 2,
  }).notNull(),

  createdAt: timestamp("created_at").defaultNow().notNull(),

  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});

export const propertyImages = pgTable("property_images", {
  id: uuid("id").primaryKey().defaultRandom(),

  propertyId: uuid("property_id")
    .notNull()
    .references(() => properties.id, { onDelete: "cascade" }),

  url: text("url").notNull(),

  createdAt: timestamp("created_at").defaultNow().notNull(),
});
