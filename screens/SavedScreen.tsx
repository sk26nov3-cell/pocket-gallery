import React from "react";
import { ScrollView, Text, View } from "react-native";
import { ArtworkCard } from "../components/ArtworkCard";
import { Feedback } from "../components/Feedback";
import { Theme } from "../theme/theme";
import { SavedArtwork } from "../db/repository";

export function SavedScreen({ theme, items, loading, error, onOpen, onRefresh }: {
  theme: Theme; items: SavedArtwork[]; loading: boolean; error: string | null;
  onOpen: (a: SavedArtwork) => void; onRefresh: () => void;
}) {
  return <ScrollView contentContainerStyle={{ padding: 18, paddingBottom: 40 }}>
    <Text allowFontScaling style={{ color: theme.text, fontSize: 27, fontWeight: "900", marginBottom: 8 }}>Saved works</Text>
    <Text style={{ color: theme.muted, fontSize: 16, marginBottom: 16 }}>Your collection is stored on this device.</Text>
    {loading ? <Feedback title="Loading saved works" message="Reading your local collection." theme={theme} busy /> : null}
    {error ? <Feedback title="Saved works unavailable" message={error} theme={theme} action={{ label: "Reload", onPress: onRefresh }} /> : null}
    {!loading && !error && items.length === 0 ? <Feedback title="No saved artworks yet" message="Open an artwork and choose Save artwork to keep it here." theme={theme} /> : null}
    {items.map((item) => <ArtworkCard key={item.id} artwork={{
      id: item.id, title: item.title, creator: item.creator, creationDate: item.creationDate,
      currentLocation: item.currentLocation, tombstone: item.tombstone, imageUrl: item.cachedImageUri || item.imageUrl,
      imageWidth: null, imageHeight: null, museumUrl: item.museumUrl
    }} theme={theme} dataSaver={false} onOpen={() => onOpen(item)} onLoadImage={() => {}} />)}
  </ScrollView>;
}
