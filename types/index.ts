/**
 * Type definitions for EduLifeHub
 */

// Theme colors object
export interface ThemeColors {
  bg: string;
  bgCard: string;
  bgCardAlt: string;
  primary: string;
  primaryLight: string;
  accent: string;
  accentGreen: string;
  accentPurple: string;
  accentRed: string;
  text: string;
  textMuted: string;
  textDim: string;
  border: string;
  borderLight: string;
  navBg: string;
  name: "dark" | "light" | "midnight" | "forest";
}

// Accent color palette
export interface AccentColorPalette {
  primary: string;
  primaryLight: string;
}

// Application theme type
export type ThemeName = "dark" | "light" | "midnight" | "forest";
export type AccentColorName = "Blue" | "Purple" | "Green" | "Orange" | "Rose";
export type FontFamily = "Sora" | "Nunito" | "Poppins" | "Inter";
export type FontSize = "small" | "medium" | "large";
export type TransportMode = "walk" | "shuttle" | "bike";

// User settings
export interface UserSettings {
  themeName: ThemeName;
  accentColor: AccentColorName;
  fontFamily: FontFamily;
  fontSize: FontSize;

  // Notifications
  notifClassReminders: boolean;
  notifShuttleAlerts: boolean;
  notifPowerAlerts: boolean;
  notifStudyGroups: boolean;
  notifWeather: boolean;
  notifLeaveTime: boolean;

  // Navigation & Mobility
  defaultTransport: TransportMode;
  showCrowdLevel: boolean;

  // Display
  compactMode: boolean;
  show24h: boolean;
  showWeather: boolean;

  // Privacy
  shareLocation: boolean;
  shareStudyStatus: boolean;

  // Profile
  name: string;
  level: string;
  dept: string;
  hostel: string;
  university: string;
}

// App Context type
export interface AppContextType {
  theme: ThemeColors;
  settings: UserSettings;
  updateSetting: <K extends keyof UserSettings>(
    key: K,
    value: UserSettings[K],
  ) => void;
}

// Schedule event
export interface ScheduleEvent {
  time: string;
  subject: string;
  room: string;
  status?: "next" | "soon" | "";
  color?: string;
}

// Alert notification
export interface AlertNotification {
  icon: string;
  text: string;
  color: string;
  time: string;
  key: string;
}

// Service location
export interface ServiceLocation {
  name: string;
  type: "ATM" | "Food" | "Health" | "Cyber" | "Market";
  dist: string;
  open: boolean;
  color?: string;
}

// Shuttle tracker
export interface ShuttleRoute {
  name: string;
  eta: string;
  cap: "Low" | "Medium" | "High";
  color?: string;
}

// Study group
export interface StudyGroup {
  name: string;
  course: string;
  members: number;
  next: string;
  active: boolean;
  color?: string;
}

// Chat message
export interface ChatMessage {
  from: "user" | "ai";
  text: string;
}

// Icon props
export interface IconProps {
  name: string;
  size?: number;
  color?: string;
}

// Badge props
export interface BadgeProps {
  children: React.ReactNode;
  color?: string;
  bg?: string;
}

// Card props
export interface CardProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
  onClick?: () => void;
}

// Toggle props
export interface ToggleProps {
  value: boolean;
  onChange: (value: boolean) => void;
}

// ProgressBar props
export interface ProgressBarProps {
  value: number;
  color?: string;
  height?: number;
}

// Avatar props
export interface AvatarProps {
  initials: string;
  color?: string;
  size?: number;
}

// Tab definition
export interface TabDef {
  icon: string;
  label: string;
  id: number;
}

// Settings section
export interface SettingsSection {
  id: string;
  label: string;
  icon: string;
  color: string;
  Comp: React.ComponentType;
}
