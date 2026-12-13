import React from "react";
import { Pressable, Text, StyleSheet, ActivityIndicator } from "react-native";
import { Theme } from "../theme/theme";

type Props = {
  title: string; onPress: () => void; theme: Theme; secondary?: boolean;
  disabled?: boolean; loading?: boolean; accessibilityLabel?: string;
};
export function ActionButton({ title, onPress, theme, secondary, disabled, loading, accessibilityLabel }: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: secondary ? theme.surface : theme.primary,
          borderColor: theme.primary, opacity: disabled ? 0.55 : pressed ? 0.78 : 1 }
      ]}
    >
      {loading ? <ActivityIndicator color={secondary ? theme.primary : "#FFFFFF"} /> :
        <Text allowFontScaling style={[styles.text, { color: secondary ? theme.primary : "#FFFFFF" }]}>{title}</Text>}
    </Pressable>
  );
}
const styles = StyleSheet.create({
  button: { minHeight: 52, paddingHorizontal: 18, borderRadius: 12, borderWidth: 2, alignItems: "center", justifyContent: "center" },
  text: { fontSize: 17, fontWeight: "700" }
});
