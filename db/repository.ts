import { eq, desc } from "drizzle-orm";
import { db } from "./client";
import { savedArtworks, settings } from "./schema";
import { Artwork } from "../api/types";

export type SavedArtwork = typeof savedArtworks.$inferSelect;

export async function listSaved(): Promise<SavedArtwork[]> {
  return db.select().from(savedArtworks).orderBy(desc(savedArtworks.savedAt));
}

export async function findSaved(id: number): Promise<SavedArtwork | undefined> {
  const rows = await db.select().from(savedArtworks).where(eq(savedArtworks.id, id)).limit(1);
  return rows[0];
}

export async function saveArtwork(artwork: Artwork, cachedImageUri: string | null): Promise<void> {
  await db.insert(savedArtworks).values({
    id: artwork.id,
    title: artwork.title,
    creator: artwork.creator,
    creationDate: artwork.creationDate,
    currentLocation: artwork.currentLocation,
    tombstone: artwork.tombstone,
    imageUrl: artwork.imageUrl,
    cachedImageUri,
    museumUrl: artwork.museumUrl,
    savedAt: new Date().toISOString()
  }).onConflictDoUpdate({
    target: savedArtworks.id,
    set: {
      title: artwork.title,
      creator: artwork.creator,
      creationDate: artwork.creationDate,
      currentLocation: artwork.currentLocation,
      tombstone: artwork.tombstone,
      imageUrl: artwork.imageUrl,
      cachedImageUri,
      museumUrl: artwork.museumUrl
    }
  });
}

export async function removeSaved(id: number): Promise<void> {
  await db.delete(savedArtworks).where(eq(savedArtworks.id, id));
}

export async function getSetting(key: string, fallback: string): Promise<string> {
  const rows = await db.select().from(settings).where(eq(settings.key, key)).limit(1);
  return rows[0]?.value ?? fallback;
}

export async function setSetting(key: string, value: string): Promise<void> {
  await db.insert(settings).values({ key, value }).onConflictDoUpdate({
    target: settings.key,
    set: { value }
  });
}
