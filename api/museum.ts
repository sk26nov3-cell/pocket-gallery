import { Artwork, mapApiArtwork } from "./types";

const BASE = "https://openaccess-api.clevelandart.org/api/artworks/";
export const PAGE_SIZE = 20;

export class MuseumApiError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MuseumApiError";
  }
}

export async function searchArtworks(
  query: string,
  skip: number,
  signal?: AbortSignal
): Promise<{ total: number; items: Artwork[] }> {
  const params = new URLSearchParams({
    q: query,
    has_image: "1",
    cc0: "1",
    skip: String(skip),
    limit: String(PAGE_SIZE),
    fields: "id,title,creators,creation_date,current_location,tombstone,images,url"
  });
  let response: Response;
  try {
    response = await fetch(`${BASE}?${params.toString()}`, { signal });
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") throw error;
    throw new MuseumApiError("Could not connect. Check your connection and try again.");
  }
  if (!response.ok) {
    throw new MuseumApiError("The museum service is temporarily unavailable. Please try again.");
  }
  let json: { info?: { total?: number }; data?: unknown[] };
  try {
    json = await response.json();
  } catch {
    throw new MuseumApiError("The museum returned an unreadable response. Please try again.");
  }
  const rawItems = Array.isArray(json.data) ? json.data : [];
  return {
    total: Number(json.info?.total ?? 0),
    items: rawItems.map((item) => mapApiArtwork(item as never))
  };
}

export async function getArtwork(id: number, signal?: AbortSignal): Promise<Artwork> {
  let response: Response;
  try {
    response = await fetch(`${BASE}${id}`, { signal });
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") throw error;
    throw new MuseumApiError("Could not load this artwork. Check your connection.");
  }
  if (!response.ok) throw new MuseumApiError("This artwork could not be found right now.");
  const json = await response.json();
  if (!json?.data) throw new MuseumApiError("The museum returned incomplete artwork data.");
  return mapApiArtwork(json.data);
}
