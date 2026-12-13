import { useCallback, useEffect, useState } from "react";
import { Artwork } from "../api/types";
import { listSaved, removeSaved, saveArtwork, SavedArtwork } from "../db/repository";
import { cacheArtworkImage } from "../db/imageCache";

export function useSavedArtworks() {
  const [items, setItems] = useState<SavedArtwork[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setError(null);
      setItems(await listSaved());
    } catch {
      setError("Saved artworks could not be read. Please reopen this screen.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void refresh(); }, [refresh]);

  const add = useCallback(async (artwork: Artwork) => {
    const cached = await cacheArtworkImage(artwork.id, artwork.imageUrl);
    await saveArtwork(artwork, cached);
    await refresh();
  }, [refresh]);

  const remove = useCallback(async (id: number) => {
    await removeSaved(id);
    await refresh();
  }, [refresh]);

  const contains = useCallback((id: number) => items.some((item) => item.id === id), [items]);
  return { items, loading, error, refresh, add, remove, contains };
}
