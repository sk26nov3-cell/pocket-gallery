export type Artwork = {
  id: number;
  title: string;
  creator: string | null;
  creationDate: string | null;
  currentLocation: string | null;
  tombstone: string | null;
  imageUrl: string | null;
  imageWidth: number | null;
  imageHeight: number | null;
  museumUrl: string | null;
};

type ApiArtwork = {
  id: number;
  title?: string | null;
  creators?: { description?: string | null }[] | null;
  creation_date?: string | null;
  current_location?: string | null;
  tombstone?: string | null;
  images?: { web?: { url?: string; width?: string; height?: string } } | null;
  url?: string | null;
};

export function mapApiArtwork(raw: ApiArtwork): Artwork {
  const web = raw.images?.web;
  const width = web?.width ? Number(web.width) : NaN;
  const height = web?.height ? Number(web.height) : NaN;
  return {
    id: raw.id,
    title: raw.title?.trim() || "Untitled artwork",
    creator: raw.creators?.[0]?.description?.trim() || null,
    creationDate: raw.creation_date?.trim() || null,
    currentLocation: raw.current_location?.trim() || null,
    tombstone: raw.tombstone?.trim() || null,
    imageUrl: web?.url || null,
    imageWidth: Number.isFinite(width) && width > 0 ? width : null,
    imageHeight: Number.isFinite(height) && height > 0 ? height : null,
    museumUrl: raw.url || null
  };
}
