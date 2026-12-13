import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const savedArtworks = sqliteTable("saved_artworks", {
  id: integer("id").primaryKey(),
  title: text("title").notNull(),
  creator: text("creator"),
  creationDate: text("creation_date"),
  currentLocation: text("current_location"),
  tombstone: text("tombstone"),
  imageUrl: text("image_url"),
  cachedImageUri: text("cached_image_uri"),
  museumUrl: text("museum_url"),
  savedAt: text("saved_at").notNull()
});

export const settings = sqliteTable("settings", {
  key: text("key").primaryKey(),
  value: text("value").notNull()
});
