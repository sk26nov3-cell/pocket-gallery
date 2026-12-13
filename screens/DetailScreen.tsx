import React from "react";
import { Image, Linking, ScrollView, Text, View, StyleSheet } from "react-native";
import { Artwork } from "../api/types";
import { SavedArtwork } from "../db/repository";
import { Theme } from "../theme/theme";
import { ActionButton } from "../components/ActionButton";
import { Feedback } from "../components/Feedback";

export function DetailScreen({ artwork, saved, theme, onBack, onSave, onRemove, saving }: {
  artwork: Artwork | SavedArtwork; saved: boolean; theme: Theme; onBack: () => void;
  onSave: () => void; onRemove: () => void; saving: boolean;
}) {
  const localImage = "cachedImageUri" in artwork ? artwork.cachedImageUri : null;
  const uri = localImage || artwork.imageUrl;
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <ActionButton title="← Back" onPress={onBack} theme={theme} secondary />
      {uri ? <Image source={{ uri }} style={styles.image} resizeMode="contain"
        accessibilityLabel={`Full artwork image: ${artwork.title}`} /> :
        <View style={[styles.noImage, { backgroundColor: theme.surface }]}><Text style={{ color: theme.muted }}>No image is available for this artwork.</Text></View>}
      <Text allowFontScaling style={[styles.title, { color: theme.text }]}>{artwork.title}</Text>
      <Text allowFontScaling style={[styles.creator, { color: theme.muted }]}>{artwork.creator || "Artist not recorded"}</Text>
      <View style={[styles.facts, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        {artwork.creationDate ? <Fact label="Date" value={artwork.creationDate} theme={theme} /> : null}
        {artwork.currentLocation ? <Fact label="Current location" value={artwork.currentLocation} theme={theme} /> : null}
        {artwork.tombstone ? <Fact label="Museum caption" value={artwork.tombstone} theme={theme} /> : null}
        {!artwork.creationDate && !artwork.currentLocation && !artwork.tombstone ?
          <Text style={{ color: theme.muted }}>Additional details are not available in the museum record.</Text> : null}
        <Text style={{ color: theme.muted, fontSize: 13 }}>Collection: Cleveland Museum of Art Open Access</Text>
      </View>
      {saved ? <ActionButton title="Remove from saved works" onPress={onRemove} theme={theme} secondary /> :
        <ActionButton title="Save artwork" onPress={onSave} theme={theme} loading={saving} />}
      {artwork.museumUrl ? <Text onPress={() => Linking.openURL(artwork.museumUrl!)}
        accessibilityRole="link" style={[styles.link, { color: theme.primary }]}>View museum record</Text> : null}
      {saved && !localImage ? <Feedback title="Saved for offline reading" message="Artwork details are stored on this device. The image could not be cached and may need a connection." theme={theme} /> : null}
    </ScrollView>
  );
}
function Fact({ label, value, theme }: { label: string; value: string; theme: Theme }) {
  return <View style={{ gap: 3 }}><Text style={{ color: theme.muted, fontWeight: "700", fontSize: 14 }}>{label}</Text>
    <Text allowFontScaling style={{ color: theme.text, fontSize: 17, lineHeight: 24 }}>{value}</Text></View>;
}
const styles = StyleSheet.create({
  container: { padding: 18, gap: 16, paddingBottom: 40 },
  image: { width: "100%", height: 360, backgroundColor: "#E8E4DC", borderRadius: 12 },
  noImage: { height: 200, borderRadius: 12, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 27, lineHeight: 34, fontWeight: "900" },
  creator: { fontSize: 18, lineHeight: 25 },
  facts: { borderWidth: 1, borderRadius: 12, padding: 16, gap: 14 },
  link: { fontSize: 16, fontWeight: "800", textDecorationLine: "underline", textAlign: "center", padding: 12 }
});
