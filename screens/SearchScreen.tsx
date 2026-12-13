import React from "react";
import { ScrollView, Text, TextInput, View, StyleSheet } from "react-native";
import { Artwork } from "../api/types";
import { Theme } from "../theme/theme";
import { ActionButton } from "../components/ActionButton";
import { ArtworkCard } from "../components/ArtworkCard";
import { Feedback } from "../components/Feedback";

export function SearchScreen({ theme, search, dataSaver, onOpen }: {
  theme: Theme; search: any; dataSaver: boolean; onOpen: (a: Artwork) => void;
}) {
  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text allowFontScaling style={[styles.heading, { color: theme.text }]}>Find your next favourite</Text>
      <Text allowFontScaling style={[styles.intro, { color: theme.muted }]}>Search the Cleveland Museum of Art collection.</Text>
      <TextInput value={search.query} onChangeText={search.setQuery}
        placeholder="Try: cat, landscape, Monet…" placeholderTextColor={theme.muted}
        returnKeyType="search" onSubmitEditing={() => search.search()}
        accessibilityLabel="Search artworks by title, artist or subject"
        style={[styles.input, { color: theme.text, backgroundColor: theme.surface, borderColor: theme.border }]} />
      <ActionButton title="Search artworks" onPress={() => search.search()} theme={theme} loading={search.loading} />
      {search.error ? <Feedback title="Something went wrong" message={search.error} theme={theme}
        action={{ label: "Try again", onPress: () => search.search(search.submittedQuery || search.query) }} /> : null}
      {search.loading ? <Feedback title="Searching the collection" message="Please wait while artworks are loaded." theme={theme} busy /> : null}
      {!search.loading && search.hasSearched && !search.error && search.items.length === 0 ?
        <Feedback title="No artworks found" message="Try a different title, artist or subject." theme={theme} /> : null}
      {search.items.length > 0 ? <Text style={[styles.count, { color: theme.muted }]}>{search.total.toLocaleString()} matching artworks · showing {search.items.length}</Text> : null}
      {search.items.map((artwork: Artwork) =>
        <ArtworkCard key={artwork.id} artwork={artwork} theme={theme} dataSaver={dataSaver}
          onOpen={() => onOpen(artwork)} onLoadImage={() => {}} />)}
      {search.canLoadMore ? <ActionButton title="Load more artworks" onPress={search.loadMore} theme={theme}
        secondary loading={search.loadingMore} /> : null}
      {search.loadingMore ? <Text style={{ color: theme.muted, textAlign: "center", margin: 12 }}>Loading more artworks…</Text> : null}
      <Text style={[styles.source, { color: theme.muted }]}>Source: Cleveland Museum of Art Open Access collection.</Text>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: { padding: 18, paddingBottom: 36, gap: 12 },
  heading: { fontSize: 27, fontWeight: "900", lineHeight: 34 },
  intro: { fontSize: 16, lineHeight: 23 },
  input: { borderWidth: 2, borderRadius: 12, minHeight: 54, paddingHorizontal: 14, fontSize: 18 },
  count: { fontSize: 14, marginTop: 8 },
  source: { fontSize: 13, lineHeight: 19, marginTop: 16 }
});
