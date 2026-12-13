import * as FileSystem from "expo-file-system/legacy";

export async function cacheArtworkImage(id: number, imageUrl: string | null): Promise<string | null> {
  if (!imageUrl) return null;
  try {
    const directory = `${FileSystem.documentDirectory}artworks/`;
    await FileSystem.makeDirectoryAsync(directory, { intermediates: true });
    const destination = `${directory}${id}.jpg`;
    const existing = await FileSystem.getInfoAsync(destination);
    if (existing.exists) return destination;
    const result = await FileSystem.downloadAsync(imageUrl, destination);
    return result.status === 200 ? result.uri : null;
  } catch {
    // Metadata can still be saved if image caching fails.
    return null;
  }
}
