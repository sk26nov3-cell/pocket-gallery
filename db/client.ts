import * as SQLite from "expo-sqlite";
import { drizzle } from "drizzle-orm/expo-sqlite";

const sqlite = SQLite.openDatabaseSync("pocket-gallery.db");
sqlite.execSync(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS saved_artworks (
    id INTEGER PRIMARY KEY NOT NULL,
    title TEXT NOT NULL,
    creator TEXT,
    creation_date TEXT,
    current_location TEXT,
    tombstone TEXT,
    image_url TEXT,
    cached_image_uri TEXT,
    museum_url TEXT,
    saved_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY NOT NULL,
    value TEXT NOT NULL
  );
`);
export const db = drizzle(sqlite);
