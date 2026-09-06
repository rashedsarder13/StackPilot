import {
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

export const recommendationSessions = pgTable("recommendation_sessions", {
  id: text("id").primaryKey(),
  shareSlug: text("share_slug").notNull().unique(),
  mode: text("mode").notNull(),
  questionnaireVersion: text("questionnaire_version").notNull(),
  profileJson: jsonb("profile_json").notNull(),
  recommendationJson: jsonb("recommendation_json").notNull(),
  catalogVersion: text("catalog_version").notNull(),
  rulesVersion: text("rules_version").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const events = pgTable("events", {
  id: text("id").primaryKey(),
  sessionId: text("session_id"),
  eventName: text("event_name").notNull(),
  toolId: text("tool_id"),
  page: text("page"),
  referrer: text("referrer"),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const affiliateOverrides = pgTable("affiliate_overrides", {
  productId: text("product_id").primaryKey(),
  status: text("status"),
  trackingUrl: text("tracking_url"),
  destinationUrl: text("destination_url"),
  active: integer("active"),
  note: text("note"),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});
