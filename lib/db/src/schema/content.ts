import { pgTable, text, serial, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const siteHeroTable = pgTable("site_hero", {
  id: serial("id").primaryKey(),
  badge: text("badge").notNull().default("Meisterbetrieb in Hamburg"),
  headline: text("headline").notNull().default("Handwerk mit Bestand. Dächer für Generationen."),
  subheadline: text("subheadline").notNull().default("Seit über 20 Jahren stehen wir für ehrliches Dachdeckerhandwerk in Hamburg. Zuverlässig, norddeutsch, bodenständig."),
  ctaPrimaryText: text("cta_primary_text").notNull().default("Kostenlose Beratung"),
  ctaSecondaryText: text("cta_secondary_text").notNull().default("0173 4577797"),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const siteServicesTable = pgTable("site_services", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  detail1: text("detail1").notNull().default(""),
  detail2: text("detail2").notNull().default(""),
  detail3: text("detail3").notNull().default(""),
  detail4: text("detail4").notNull().default(""),
  imageFilename: text("image_filename").notNull().default(""),
  imageUrl: text("image_url"),
  sortOrder: integer("sort_order").notNull().default(0),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const siteTestimonialsTable = pgTable("site_testimonials", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  location: text("location").notNull(),
  rating: integer("rating").notNull().default(5),
  date: text("date").notNull(),
  service: text("service").notNull(),
  body: text("body").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const siteProjectsTable = pgTable("site_projects", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  description: text("description").notNull(),
  imageFilename: text("image_filename").notNull().default(""),
  imageUrl: text("image_url"),
  sortOrder: integer("sort_order").notNull().default(0),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const siteAboutTable = pgTable("site_about", {
  id: serial("id").primaryKey(),
  headline: text("headline").notNull().default("Über uns"),
  body: text("body").notNull().default(""),
  yearsExperience: integer("years_experience").notNull().default(20),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const siteContactTable = pgTable("site_contact", {
  id: serial("id").primaryKey(),
  phone: text("phone").notNull().default("0173 4577797"),
  email: text("email").notNull().default("info@goldberg-dach.de"),
  street: text("street").notNull().default("Handwerkerstraße 42"),
  city: text("city").notNull().default("Hamburg"),
  zip: text("zip").notNull().default("22769"),
  hours: text("hours").notNull().default("Mo–Do: 08:00 – 16:00 Uhr, Fr: 09:00 – 15:30 Uhr"),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertSiteHeroSchema = createInsertSchema(siteHeroTable).omit({ id: true, updatedAt: true });
export const insertSiteServiceSchema = createInsertSchema(siteServicesTable).omit({ id: true, updatedAt: true });
export const insertSiteTestimonialSchema = createInsertSchema(siteTestimonialsTable).omit({ id: true, updatedAt: true });
export const insertSiteProjectSchema = createInsertSchema(siteProjectsTable).omit({ id: true, updatedAt: true });
export const insertSiteAboutSchema = createInsertSchema(siteAboutTable).omit({ id: true, updatedAt: true });
export const insertSiteContactSchema = createInsertSchema(siteContactTable).omit({ id: true, updatedAt: true });

export type SiteHero = typeof siteHeroTable.$inferSelect;
export type SiteService = typeof siteServicesTable.$inferSelect;
export type SiteTestimonial = typeof siteTestimonialsTable.$inferSelect;
export type SiteProject = typeof siteProjectsTable.$inferSelect;
export type SiteAbout = typeof siteAboutTable.$inferSelect;
export type SiteContact = typeof siteContactTable.$inferSelect;
