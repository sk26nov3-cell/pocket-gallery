export type Theme = {
  background: string; surface: string; text: string; muted: string;
  primary: string; border: string; danger: string; success: string;
};
export const normalTheme: Theme = {
  background: "#F7F5F0", surface: "#FFFFFF", text: "#242321",
  muted: "#5B5954", primary: "#315B50", border: "#D8D4CB",
  danger: "#9B2C2C", success: "#24613D"
};
export const highContrastTheme: Theme = {
  background: "#FFFFFF", surface: "#FFFFFF", text: "#000000",
  muted: "#242424", primary: "#003B2F", border: "#333333",
  danger: "#A00000", success: "#005A20"
};
export const spacing = { xs: 6, sm: 10, md: 16, lg: 24, xl: 32 };
