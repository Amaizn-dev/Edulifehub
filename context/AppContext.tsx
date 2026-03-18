import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";
import { ACCENT_COLORS, DEFAULT_SETTINGS, THEMES } from "../constants/theme";
import type { AppContextType, ThemeColors, UserSettings } from "../types";

/**
 * App Context for theme and settings management
 */
const AppContext = createContext<AppContextType | undefined>(undefined);

/**
 * App Provider Component
 */
export function AppProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<UserSettings>(DEFAULT_SETTINGS);
  const [isLoading, setIsLoading] = useState(true);

  // Load settings from AsyncStorage on mount
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const saved = await AsyncStorage.getItem("edulife_settings");
        if (saved) {
          setSettings(JSON.parse(saved));
        }
      } catch (error) {
        console.error("Failed to load settings:", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadSettings();
  }, []);

  // Save settings to AsyncStorage
  const updateSetting = async <K extends keyof UserSettings>(
    key: K,
    value: UserSettings[K],
  ) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    try {
      await AsyncStorage.setItem(
        "edulife_settings",
        JSON.stringify(newSettings),
      );
    } catch (error) {
      console.error("Failed to save setting:", error);
    }
  };

  // Compute theme based on settings
  const baseTheme = THEMES[settings.themeName] || THEMES.dark;
  const accentColors =
    ACCENT_COLORS[settings.accentColor] || ACCENT_COLORS.Blue;
  const theme: ThemeColors = {
    ...baseTheme,
    ...accentColors,
  };

  const value: AppContextType = {
    theme,
    settings,
    updateSetting,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

/**
 * Hook to use App Context
 */
export function useApp(): AppContextType {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within AppProvider");
  }
  return context;
}
