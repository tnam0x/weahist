// Chart palettes. Surface/ink/series values mirror the design tokens in
// styles.css (an e2e test keeps the two in sync); light and dark are chosen
// separately, not inverted.

export const FONT_FAMILY =
  'system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';

export const LIGHT = {
  template: "plotly_white",
  paperBg: "#ffffff",
  plotBg: "#ffffff",
  text: "#0e1a2b",
  textMute: "#5a6980",
  grid: "#e1e7ee",
  border: "#c3cdd9",
  tempLine: "#e2601f",
  humidityLine: "#1f74d6",
  aqiLine: "#2b3a52",
  daySeparator: "#e1e7ee",
  legendBg: "rgba(255,255,255,0.85)",
  annotationBg: "rgba(255,255,255,0.94)",
  bandOpacity: [0.2, 0.24, 0.22, 0.2, 0.2, 0.22],
};

export const DARK = {
  template: "plotly_dark",
  paperBg: "#121c2c",
  plotBg: "#121c2c",
  text: "#eef3fa",
  textMute: "#8d9cb3",
  grid: "#1f2b40",
  border: "#2f3e57",
  tempLine: "#f07a42",
  humidityLine: "#4f9ef2",
  aqiLine: "#e3eaf5",
  daySeparator: "#1f2b40",
  legendBg: "rgba(18,28,44,0.85)",
  annotationBg: "rgba(18,28,44,0.94)",
  // EPA hues are neon; keep them as a quiet wash on the dark surface.
  bandOpacity: [0.14, 0.12, 0.16, 0.18, 0.2, 0.24],
};

export function paletteFor(theme) {
  return theme === "dark" ? DARK : LIGHT;
}
