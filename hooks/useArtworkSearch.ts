import { useCallback, useEffect, useRef, useState } from "react";
import { Artwork } from "../api/types";
import { PAGE_SIZE, searchArtworks } from "../api/museum";

export function useArtworkSearch() {
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [items, setItems] = useState<Artwork[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const controller = useRef<AbortController | null>(null);
  const offset = useRef(0);

  const search = useCallback(async (term = query) => {
    const clean = term.trim();
    if (!clean) {
      setError("Enter an artist, title or subject to search.");
      setHasSearched(false);
      return;
    }
    controller.current?.abort();
    const nextController = new AbortController();
    controller.current = nextController;
    setSubmittedQuery(clean);
    setLoading(true);
    setLoadingMore(false);
    setError(null);
    setHasSearched(true);
    setItems([]);
    offset.current = 0;
    try {
      const result = await searchArtworks(clean, 0, nextController.signal);
      if (controller.current !== nextController) return;
      setItems(result.items);
      setTotal(result.total);
      offset.current = result.items.length;
    } catch (e) {
      if (e instanceof Error && e.name === "AbortError") return;
      setError(e instanceof Error ? e.message : "Search failed. Please try again.");
    } finally {
      if (controller.current === nextController) setLoading(false);
    }
  }, [query]);

  const loadMore = useCallback(async () => {
    if (loading || loadingMore || !submittedQuery || offset.current >= total) return;
    const nextController = new AbortController();
    controller.current?.abort();
    controller.current = nextController;
    setLoadingMore(true);
    setError(null);
    try {
      const result = await searchArtworks(submittedQuery, offset.current, nextController.signal);
      if (controller.current !== nextController) return;
      setItems((current) => [...current, ...result.items]);
      offset.current += result.items.length;
      setTotal(result.total);
    } catch (e) {
      if (e instanceof Error && e.name === "AbortError") return;
      setError(e instanceof Error ? e.message : "More artworks could not be loaded.");
    } finally {
      if (controller.current === nextController) setLoadingMore(false);
    }
  }, [loading, loadingMore, submittedQuery, total]);

  useEffect(() => () => controller.current?.abort(), []);
  return {
    query, setQuery, submittedQuery, items, total, loading, loadingMore,
    error, hasSearched, search, loadMore, canLoadMore: items.length < total
  };
}
