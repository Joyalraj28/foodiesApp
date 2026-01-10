import { Platform } from "react-native";

/**
 * Indian-inspired warm color palette
 * Saffron / Orange / Yellow based
 */

// Core brand colors
const saffron = "#FF6F00";   // Deep saffron orange
const marigold = "#FFC107";  // Indian yellow
const spiceRed = "#D84315";  // Chili red
const darkBg = "#121212";

export const Colors = {
  light: {
    text: "#1F1F1F",
    background: "#FFF8EE",        // warm off-white
    tint: saffron,                // primary action color
    icon: "#6B5E52",
    tabIconDefault: "#9E8C7C",
    tabIconSelected: saffron,
    card: "#FFFFFF",
    border: "#F1E0C8",
    danger: spiceRed,
    success: "#2E7D32",
    price: "#2E7D32",
  },

  dark: {
    text: "#F5F5F5",
    background: darkBg,
    tint: marigold,               // brighter in dark mode
    icon: "#CFC6BC",
    tabIconDefault: "#9E9E9E",
    tabIconSelected: marigold,
    card: "#1E1E1E",
    border: "#2C2C2C",
    danger: "#FF7043",
    success: "#66BB6A",
    price: marigold,
  },
};

/**
 * Main color constants (using light theme as default)
 * Use this for direct imports in components
 */
export const COLORS = {
  primary: saffron,              // Consolidated to use saffron
  background: "#FFF8EE",         // Using warm off-white from Colors.light
  card: "#FFFFFF",
  text: "#1F1F1F",               // Using Colors.light.text
  textSecondary: "#9E8C7C",      // Using tabIconDefault for consistency
  muted: "#777777",
  danger: spiceRed,              // Using spiceRed constant
  success: "#2E7D32",
  border: "#F1E0C8",             // Added from Colors.light
  price: "#2E7D32",              // Added for price displays
};

/**
 * Font configuration
 */
export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  android: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', sans-serif",
    mono: "monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
});

/**
 * Spacing scale
 */
export const SPACING = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 24,
  xl: 32,  // Added for larger spacing needs
};

/**
 * Border radius scale
 */
export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  full: 9999,  // Added for fully rounded elements
};