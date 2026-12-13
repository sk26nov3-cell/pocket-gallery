import React from "react";
import { Switch, Text, View } from "react-native";
import { Theme } from "../theme/theme";

function SettingRow({ title, description, value, onChange, theme }: {
  title: string; description: string; value: boolean; onChange: (v: boolean) => void; theme: Theme;
}) {
  return <View style={{ padding: 16, borderWidth: 1, borderColor: theme.border, borderRadius: 12, backgroundColor: theme.surface, flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 14 }}>
    <View style={{ flex: 1, gap: 5 }}>
      <Text allowFontScaling style={{ color: theme.text, fontSize: 18, fontWeight: "800" }}>{title}</Text>
      <Text allowFontScaling style={{ color: theme.muted, fontSize: 15, lineHeight: 21 }}>{description}</Text>
    </View>
    <Switch value={value} onValueChange={onChange} accessibilityRole="switch" accessibilityLabel={title}
      trackColor={{ true: theme.primary, false: theme.border }} />
  </View>;
}
export function SettingsScreen({ theme, highContrast, dataSaver, onContrast, onDataSaver }: {
  theme: Theme; highContrast: boolean; dataSaver: boolean;
  onContrast: (v: boolean) => void; onDataSaver: (v: boolean) => void;
}) {
  return <View style={{ padding: 18 }}>
    <Text allowFontScaling style={{ color: theme.text, fontSize: 27, fontWeight: "900", marginBottom: 8 }}>Settings</Text>
    <Text style={{ color: theme.muted, fontSize: 16, lineHeight: 23, marginBottom: 22 }}>Adjust the app to your needs. Changes are saved on this device.</Text>
    <SettingRow title="High contrast" description="Use stronger text and interface colours for easier reading." value={highContrast} onChange={onContrast} theme={theme} />
    <SettingRow title="Data saver" description="Do not load result-list images automatically. Tap an image placeholder to load it." value={dataSaver} onChange={onDataSaver} theme={theme} />
    <Text style={{ color: theme.muted, fontSize: 14, lineHeight: 21 }}>The app uses the Cleveland Museum of Art Open Access API. Saved artwork information is stored locally in SQLite.</Text>
  </View>;
}
