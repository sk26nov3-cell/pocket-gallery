import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Theme } from "../theme/theme";
import { ActionButton } from "./ActionButton";

export function Feedback({ title, message, theme, action, busy }: {
  title: string; message: string; theme: Theme; action?: { label: string; onPress: () => void }; busy?: boolean;
}) {
  return (
    <View accessibilityLiveRegion="polite" style={styles.wrap}>
      <Text allowFontScaling style={[styles.title, { color: theme.text }]}>{busy ? "Please wait" : title}</Text>
      <Text allowFontScaling style={[styles.message, { color: theme.muted }]}>{message}</Text>
      {action ? <ActionButton title={action.label} onPress={action.onPress} theme={theme} secondary /> : null}
    </View>
  );
}
const styles = StyleSheet.create({
  wrap: { padding: 24, alignItems: "center", gap: 12, marginTop: 24 },
  title: { fontSize: 21, fontWeight: "800", textAlign: "center" },
  message: { fontSize: 16, lineHeight: 24, textAlign: "center" }
});
