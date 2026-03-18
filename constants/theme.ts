import type { AccentColorPalette, ThemeColors, UserSettings } from "../types";

/**
 * Theme definitions
 */
export const THEMES: Record<string, ThemeColors> = {
  dark: {
    bg: "#0A0E1A",
    bgCard: "#111827",
    bgCardAlt: "#161D2E",
    primary: "#4F8EF7",
    primaryLight: "#7BAEFF",
    accent: "#F7A84F",
    accentGreen: "#4FEDB5",
    accentPurple: "#A78BFA",
    accentRed: "#F77070",
    text: "#F0F4FF",
    textMuted: "#8A9BBE",
    textDim: "#4B5A7A",
    border: "#1E2A42",
    borderLight: "#2A3A5C",
    navBg: "#0D1525",
    name: "dark",
  },
  light: {
    bg: "#F4F6FB",
    bgCard: "#FFFFFF",
    bgCardAlt: "#EEF1F8",
    primary: "#3A7BED",
    primaryLight: "#5B9BFF",
    accent: "#E8900A",
    accentGreen: "#18B880",
    accentPurple: "#7C5CDB",
    accentRed: "#E84F4F",
    text: "#0D1525",
    textMuted: "#5A6A8A",
    textDim: "#9AAAC4",
    border: "#DCE3F0",
    borderLight: "#C8D3E8",
    navBg: "#FFFFFF",
    name: "light",
  },
  midnight: {
    bg: "#070B14",
    bgCard: "#0D1120",
    bgCardAlt: "#101520",
    primary: "#7B5EF8",
    primaryLight: "#9C82FF",
    accent: "#FF7B54",
    accentGreen: "#3EDBA8",
    accentPurple: "#CF9FFF",
    accentRed: "#FF5C5C",
    text: "#E8EEFF",
    textMuted: "#7A85AA",
    textDim: "#3A4560",
    border: "#171D30",
    borderLight: "#202840",
    navBg: "#08090F",
    name: "midnight",
  },
  forest: {
    bg: "#0B140E",
    bgCard: "#111A13",
    bgCardAlt: "#141E16",
    primary: "#4ADE80",
    primaryLight: "#86EFAC",
    accent: "#FBD07C",
    accentGreen: "#34D399",
    accentPurple: "#A78BFA",
    accentRed: "#F87171",
    text: "#E8F5EB",
    textMuted: "#7AAB80",
    textDim: "#3A6040",
    border: "#1A2B1C",
    borderLight: "#253D28",
    navBg: "#080F0A",
    name: "forest",
  },
};

/**
 * Accent color palettes
 */
export const ACCENT_COLORS: Record<string, AccentColorPalette> = {
  Blue: { primary: "#4F8EF7", primaryLight: "#7BAEFF" },
  Purple: { primary: "#A78BFA", primaryLight: "#C4B5FD" },
  Green: { primary: "#4FEDB5", primaryLight: "#86F5D0" },
  Orange: { primary: "#F7A84F", primaryLight: "#FBC97F" },
  Rose: { primary: "#F77070", primaryLight: "#FCA5A5" },
};

/**
 * Font families
 */
export const FONTS: Record<string, string> = {
  Sora: "'Sora', sans-serif",
  Nunito: "'Nunito', sans-serif",
  Poppins: "'Poppins', sans-serif",
  Inter: "'Inter', sans-serif",
};

/**
 * Default user settings
 */
export const DEFAULT_SETTINGS: UserSettings = {
  themeName: "dark",
  accentColor: "Blue",
  fontFamily: "Sora",
  fontSize: "medium",
  notifClassReminders: true,
  notifShuttleAlerts: true,
  notifPowerAlerts: true,
  notifStudyGroups: false,
  notifWeather: true,
  notifLeaveTime: true,
  defaultTransport: "shuttle",
  showCrowdLevel: true,
  compactMode: false,
  show24h: false,
  showWeather: true,
  shareLocation: true,
  shareStudyStatus: true,
  name: "Chidi",
  level: "300L",
  dept: "Computer Engineering",
  hostel: "Block C",
  university: "UniCampus",
};
