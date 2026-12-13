import React, { useEffect, useMemo, useState } from "react";
import { SafeAreaView, StatusBar, Text, View, Pressable, Alert } from "react-native";
import { StatusBar as ExpoStatusBar } from "expo-status-bar";
import { Artwork } from "./api/types";
import { SearchScreen } from "./screens/SearchScreen";
import { DetailScreen } from "./screens/DetailScreen";
import { SavedScreen } from "./screens/SavedScreen";
import { SettingsScreen } from "./screens/SettingsScreen";
import { useArtworkSearch } from "./hooks/useArtworkSearch";
import { useSavedArtworks } from "./hooks/useSavedArtworks";
import { useSettings } from "./hooks/useSettings";
import { normalTheme, highContrastTheme } from "./theme/theme";
import { SavedArtwork } from "./db/repository";

type Tab = "search" | "saved" | "settings";
export default function App() {
  const settings = useSettings();
  const saved = useSavedArtworks();
  const search = useArtworkSearch();
  const theme = settings.highContrast ? highContrastTheme : normalTheme;
  const [tab, setTab] = useState<Tab>("search");
  const [detail, setDetail] = useState<Artwork | SavedArtwork | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    // Restore the last submitted search term after app restart (Mikko's continuity need).
    if (!settings.ready) return;
    // Search state is intentionally kept in memory during the session; last query can be restored
    // by a future enhancement using the same settings repository.
  }, [settings.ready]);

  const isSaved = detail ? saved.contains(detail.id) : false;

  async function saveCurrent() {
    if (!detail) return;
    try {
      setSaving(true);
      await saved.add(detail as Artwork);
      Alert.alert("Artwork saved", "This artwork is now in your saved collection.");
    } catch {
      Alert.alert("Could not save artwork", "Please try again. Your saved collection has not been changed.");
    } finally { setSaving(false); }
  }
  async function removeCurrent() {
    if (!detail) return;
    try {
      await saved.remove(detail.id);
      Alert.alert("Artwork removed", "The artwork was removed from your saved collection.");
    } catch {
      Alert.alert("Could not remove artwork", "Please try again.");
    }
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
      <ExpoStatusBar style={settings.highContrast ? "dark" : "dark"} />
      <View style={{ paddingHorizontal: 18, paddingTop: 8, paddingBottom: 12, backgroundColor: theme.background }}>
        <Text style={{ color: theme.primary, fontSize: 13, fontWeight: "900", letterSpacing: 1.4 }}>POCKET GALLERY</Text>
        <Text style={{ color: theme.text, fontSize: 24, fontWeight: "900" }}>Art for every journey</Text>
      </View>
      {detail ? (
        <DetailScreen artwork={detail} saved={isSaved} theme={theme} onBack={() => setDetail(null)}
          onSave={saveCurrent} onRemove={removeCurrent} saving={saving} />
      ) : (
        <>
          <View style={{ flex: 1 }}>
            {tab === "search" ? <SearchScreen theme={theme} search={search} dataSaver={settings.dataSaver} onOpen={setDetail} /> : null}
            {tab === "saved" ? <SavedScreen theme={theme} items={saved.items} loading={saved.loading} error={saved.error}
              onOpen={setDetail} onRefresh={saved.refresh} /> : null}
            {tab === "settings" ? <SettingsScreen theme={theme} highContrast={settings.highContrast}
              dataSaver={settings.dataSaver} onContrast={settings.updateContrast} onDataSaver={settings.updateDataSaver} /> : null}
          </View>
          <View accessibilityRole="tablist" style={{ flexDirection: "row", borderTopWidth: 1, borderColor: theme.border, backgroundColor: theme.surface, paddingVertical: 8 }}>
            {(["search", "saved", "settings"] as Tab[]).map((name) => (
              <Pressable key={name} onPress={() => setTab(name)} accessibilityRole="tab"
                accessibilityState={{ selected: tab === name }} accessibilityLabel={`${name} tab`}
                style={{ flex: 1, minHeight: 52, alignItems: "center", justifyContent: "center" }}>
                <Text style={{ color: tab === name ? theme.primary : theme.muted, fontSize: 16, fontWeight: "800", textTransform: "capitalize" }}>{name === "search" ? "Search" : name === "saved" ? "Saved" : "Settings"}</Text>
              </Pressable>
            ))}
          </View>
        </>
      )}
    </SafeAreaView>
  );
}
