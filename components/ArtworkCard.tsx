import React from "react";
import { Image, Pressable, Text, View, StyleSheet } from "react-native";
import { Artwork } from "../api/types";
import { Theme } from "../theme/theme";

export function ArtworkCard({ artwork, theme, dataSaver, onOpen, onLoadImage }: {
  artwork: Artwork; theme: Theme; dataSaver: boolean; onOpen: () => void; onLoadImage: () => void;
}) {
  const [imageEnabled, setImageEnabled] = React.useState(!dataSaver);
  React.useEffect(() => setImageEnabled(!dataSaver), [dataSaver]);
  return (
    <Pressable onPress={onOpen} accessibilityRole="button"
      accessibilityLabel={`Open ${artwork.title}, ${artwork.creator || "artist unknown"}`}
      style={({ pressed }) => [styles.card, { backgroundColor: theme.surface, borderColor: theme.border, opacity: pressed ? 0.8 : 1 }]}>
      {artwork.imageUrl && imageEnabled ? (
        <Image source={{ uri: artwork.imageUrl }} style={styles.image} resizeMode="cover"
          accessibilityLabel={`Artwork image: ${artwork.title}`} />
      ) : (
        <View style={[styles.placeholder, { backgroundColor: theme.background }]}>
          <Text allowFontScaling style={{ color: theme.muted, textAlign: "center" }}>
            {artwork.imageUrl && dataSaver ? "Image not loaded to save data" : "Image unavailable"}
          </Text>
          {artwork.imageUrl && dataSaver ? (
            <Text onPress={() => { setImageEnabled(true); onLoadImage(); }} accessibilityRole="button"
              accessibilityLabel={`Load image for ${artwork.title}`} style={[styles.loadText, { color: theme.primary }]}>Tap to load image</Text>
          ) : null}
        </View>
      )}
      <View style={styles.copy}>
        <Text allowFontScaling numberOfLines={2} style={[styles.title, { color: theme.text }]}>{artwork.title}</Text>
        <Text allowFontScaling numberOfLines={2} style={[styles.creator, { color: theme.muted }]}>{artwork.creator || "Artist not recorded"}</Text>
      </View>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  card: { borderWidth: 1, borderRadius: 14, overflow: "hidden", marginBottom: 14 },
  image: { width: "100%", height: 190, backgroundColor: "#E5E1D8" },
  placeholder: { height: 190, justifyContent: "center", alignItems: "center", padding: 16, gap: 8 },
  loadText: { fontWeight: "800", fontSize: 16, textDecorationLine: "underline" },
  copy: { padding: 14, gap: 5 },
  title: { fontSize: 18, fontWeight: "800", lineHeight: 24 },
  creator: { fontSize: 15, lineHeight: 21 }
});
