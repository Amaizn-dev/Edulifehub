import React, { useState } from "react";
import {
    Pressable,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { Avatar, Badge, Card, Icon, Toggle } from "../../components/ui";
import { ACCENT_COLORS, THEMES } from "../../constants/theme";
import { useApp } from "../../context/AppContext";
import type {
    AccentColorName,
    FontSize,
    ThemeName,
    TransportMode
} from "../../types";

/**
 * Settings Screen - App configuration
 */
export default function SettingsScreen() {
  const { theme, settings, updateSetting } = useApp();
  const [section, setSection] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const flash = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  const settingsSections = [
    { id: "profile", label: "Profile", icon: "user", color: theme.primary },
    {
      id: "appearance",
      label: "Appearance",
      icon: "palette",
      color: theme.accentPurple,
    },
    {
      id: "notifications",
      label: "Notifications",
      icon: "bell",
      color: theme.accent,
    },
    {
      id: "navigation",
      label: "Navigation",
      icon: "navigation",
      color: theme.accentGreen,
    },
    { id: "privacy", label: "Privacy", icon: "shield", color: theme.accentRed },
  ];

  // Profile Section
  const ProfileSection = () => (
    <Card>
      <SectionHeader icon="user" title="Profile" color={theme.primary} />
      {[
        { key: "name", label: "Display Name" },
        { key: "level", label: "Academic Level" },
        { key: "dept", label: "Department" },
        { key: "hostel", label: "Hostel / Block" },
        { key: "university", label: "University" },
      ].map((field) => (
        <View key={field.key} style={styles.fieldContainer}>
          <Text style={[styles.fieldLabel, { color: theme.textMuted }]}>
            {field.label}
          </Text>
          <TextInput
            value={settings[field.key as keyof typeof settings] as string}
            onChangeText={(value) => updateSetting(field.key as any, value)}
            onBlur={flash}
            style={[
              styles.fieldInput,
              {
                backgroundColor: theme.bgCardAlt,
                borderColor: theme.border,
                color: theme.text,
              },
            ]}
            placeholderTextColor={theme.textMuted}
          />
        </View>
      ))}
    </Card>
  );

  // Appearance Section
  const AppearanceSection = () => (
    <Card>
      <SectionHeader
        icon="palette"
        title="Appearance"
        color={theme.accentPurple}
      />

      {/* Theme Selector */}
      <View style={styles.settingGroup}>
        <Text style={[styles.groupLabel, { color: theme.text }]}>
          App Theme
        </Text>
        <View style={styles.themeGrid}>
          {Object.entries(THEMES).map(([key, themeColors]) => (
            <Pressable
              key={key}
              onPress={() => {
                updateSetting("themeName", key as ThemeName);
                flash();
              }}
              style={[
                styles.themeOption,
                {
                  backgroundColor: themeColors.bg,
                  borderColor:
                    settings.themeName === key
                      ? theme.primary
                      : themeColors.border,
                  borderWidth: settings.themeName === key ? 2 : 1,
                },
              ]}
            >
              <View
                style={[
                  styles.themePreview,
                  {
                    backgroundColor: themeColors.primary,
                  },
                ]}
              />
              <Text
                style={[
                  styles.themeName,
                  {
                    color: themeColors.text,
                    textTransform: "capitalize",
                  },
                ]}
              >
                {key}
              </Text>
              {settings.themeName === key && (
                <Icon name="check" size={14} color={theme.primary} />
              )}
            </Pressable>
          ))}
        </View>
      </View>

      {/* Accent Color */}
      <View style={styles.settingGroup}>
        <Text style={[styles.groupLabel, { color: theme.text }]}>
          Accent Color
        </Text>
        <View style={styles.colorGrid}>
          {Object.entries(ACCENT_COLORS).map(([name, colors]) => (
            <Pressable
              key={name}
              onPress={() => {
                updateSetting("accentColor", name as AccentColorName);
                flash();
              }}
              style={styles.colorOption}
            >
              <View
                style={[
                  styles.colorDot,
                  {
                    backgroundColor: colors.primary,
                    borderColor:
                      settings.accentColor === name ? "#fff" : "transparent",
                    borderWidth: settings.accentColor === name ? 3 : 0,
                  },
                ]}
              />
              <Text
                style={[
                  styles.colorLabel,
                  {
                    color:
                      settings.accentColor === name
                        ? theme.text
                        : theme.textDim,
                  },
                ]}
              >
                {name}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      {/* Font Size */}
      <SettingRow label="Text Size">
        <View style={styles.chipRow}>
          {[
            { value: "small" as FontSize, label: "Small" },
            { value: "medium" as FontSize, label: "Medium" },
            { value: "large" as FontSize, label: "Large" },
          ].map((opt) => (
            <Pressable
              key={opt.value}
              onPress={() => {
                updateSetting("fontSize", opt.value);
                flash();
              }}
              style={[
                styles.chip,
                {
                  backgroundColor:
                    settings.fontSize === opt.value
                      ? theme.primary
                      : theme.bgCardAlt,
                },
              ]}
            >
              <Text
                style={[
                  styles.chipText,
                  {
                    color:
                      settings.fontSize === opt.value
                        ? "#fff"
                        : theme.textMuted,
                  },
                ]}
              >
                {opt.label}
              </Text>
            </Pressable>
          ))}
        </View>
      </SettingRow>

      {/* Toggles */}
      <SettingRow label="Compact Mode">
        <Toggle
          value={settings.compactMode}
          onChange={(v) => {
            updateSetting("compactMode", v);
            flash();
          }}
        />
      </SettingRow>
      <SettingRow label="24-Hour Clock">
        <Toggle
          value={settings.show24h}
          onChange={(v) => {
            updateSetting("show24h", v);
            flash();
          }}
        />
      </SettingRow>
      <SettingRow label="Weather Widget">
        <Toggle
          value={settings.showWeather}
          onChange={(v) => {
            updateSetting("showWeather", v);
            flash();
          }}
        />
      </SettingRow>
    </Card>
  );

  // Notifications Section
  const NotificationsSection = () => (
    <Card>
      <SectionHeader icon="bell" title="Notifications" color={theme.accent} />
      {[
        { key: "notifClassReminders", label: "Class Reminders" },
        { key: "notifShuttleAlerts", label: "Shuttle Alerts" },
        { key: "notifPowerAlerts", label: "Power & Water Alerts" },
        { key: "notifStudyGroups", label: "Study Group Activity" },
        { key: "notifWeather", label: "Weather Warnings" },
        { key: "notifLeaveTime", label: "Leave Time Reminders" },
      ].map((notif) => (
        <SettingRow key={notif.key} label={notif.label}>
          <Toggle
            value={settings[notif.key as keyof typeof settings] as boolean}
            onChange={(v) => {
              updateSetting(notif.key as any, v);
              flash();
            }}
          />
        </SettingRow>
      ))}
    </Card>
  );

  // Navigation Section
  const NavigationSection = () => (
    <Card>
      <SectionHeader
        icon="navigation"
        title="Navigation"
        color={theme.accentGreen}
      />
      <SettingRow label="Default Transport">
        <View style={styles.chipRow}>
          {[
            { value: "walk" as TransportMode, label: "🚶 Walk" },
            { value: "shuttle" as TransportMode, label: "🚌 Shuttle" },
            { value: "bike" as TransportMode, label: "🚲 Bike" },
          ].map((opt) => (
            <Pressable
              key={opt.value}
              onPress={() => updateSetting("defaultTransport", opt.value)}
              style={[
                styles.chip,
                {
                  backgroundColor:
                    settings.defaultTransport === opt.value
                      ? theme.primary
                      : theme.bgCardAlt,
                },
              ]}
            >
              <Text
                style={[
                  styles.chipText,
                  {
                    color:
                      settings.defaultTransport === opt.value
                        ? "#fff"
                        : theme.textMuted,
                  },
                ]}
              >
                {opt.label}
              </Text>
            </Pressable>
          ))}
        </View>
      </SettingRow>
      <SettingRow label="Show Crowd Level">
        <Toggle
          value={settings.showCrowdLevel}
          onChange={(v) => {
            updateSetting("showCrowdLevel", v);
            flash();
          }}
        />
      </SettingRow>
    </Card>
  );

  // Privacy Section
  const PrivacySection = () => (
    <Card>
      <SectionHeader icon="shield" title="Privacy" color={theme.accentRed} />
      <SettingRow label="Share My Location">
        <Toggle
          value={settings.shareLocation}
          onChange={(v) => {
            updateSetting("shareLocation", v);
            flash();
          }}
        />
      </SettingRow>
      <SettingRow label="Share Study Status">
        <Toggle
          value={settings.shareStudyStatus}
          onChange={(v) => {
            updateSetting("shareStudyStatus", v);
            flash();
          }}
        />
      </SettingRow>
      <View
        style={[
          styles.infoBox,
          {
            backgroundColor: `${theme.accentRed}08`,
            borderColor: `${theme.accentRed}20`,
          },
        ]}
      >
        <Icon name="info" size={13} color={theme.accentRed} />
        <Text style={[styles.infoText, { color: theme.textMuted }]}>
          Your data is stored locally and never shared.
        </Text>
      </View>
    </Card>
  );

  const renderSection = () => {
    if (section === "profile") return <ProfileSection />;
    if (section === "appearance") return <AppearanceSection />;
    if (section === "notifications") return <NotificationsSection />;
    if (section === "navigation") return <NavigationSection />;
    if (section === "privacy") return <PrivacySection />;
    return null;
  };

  if (section) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.backHeader}>
            <Pressable
              onPress={() => setSection(null)}
              style={[
                styles.backBtn,
                {
                  backgroundColor: theme.bgCard,
                  borderColor: theme.border,
                },
              ]}
            >
              <Icon name="chevronLeft" size={18} color={theme.text} />
            </Pressable>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              {settingsSections.find((s) => s.id === section)?.label}
            </Text>
          </View>
          <View style={styles.sectionContent}>{renderSection()}</View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.text }]}>Settings</Text>
          <Text style={[styles.subtitle, { color: theme.textMuted }]}>
            Customize your EduLife experience
          </Text>
        </View>

        {/* Profile Card */}
        <Card style={{ borderColor: theme.primary, borderWidth: 1 }}>
          <View style={styles.profileCard}>
            <Avatar
              initials={settings.name.charAt(0).toUpperCase()}
              color={theme.primary}
              size={60}
            />
            <View style={styles.profileInfo}>
              <Text style={[styles.profileName, { color: theme.text }]}>
                {settings.name}
              </Text>
              <Text style={[styles.profileLevel, { color: theme.textMuted }]}>
                {settings.level} · {settings.dept}
              </Text>
              <Text style={[styles.profileUniv, { color: theme.textDim }]}>
                {settings.university} · {settings.hostel}
              </Text>
            </View>
            <Pressable
              onPress={() => setSection("profile")}
              style={[
                styles.editBtn,
                {
                  backgroundColor: `${theme.primary}20`,
                  borderColor: `${theme.primary}40`,
                },
              ]}
            >
              <Icon name="edit" size={14} color={theme.primary} />
            </Pressable>
          </View>
        </Card>

        {/* Settings Menu */}
        <Card style={styles.menuCard}>
          {settingsSections.map((sec, i) => (
            <Pressable
              key={sec.id}
              onPress={() => setSection(sec.id)}
              style={[
                styles.menuItem,
                {
                  borderBottomColor: theme.border,
                  borderBottomWidth: i < settingsSections.length - 1 ? 1 : 0,
                },
              ]}
            >
              <View
                style={[
                  styles.menuIcon,
                  {
                    backgroundColor: `${sec.color}18`,
                  },
                ]}
              >
                <Icon name={sec.icon} size={17} color={sec.color} />
              </View>
              <Text style={[styles.menuLabel, { color: theme.text }]}>
                {sec.label}
              </Text>
              <Icon name="chevron" size={16} color={theme.textDim} />
            </Pressable>
          ))}
        </Card>

        {/* About Card */}
        <Card style={styles.aboutCard}>
          <View style={styles.aboutContent}>
            <View
              style={[
                styles.aboutIcon,
                {
                  backgroundColor: `${theme.primary}20`,
                },
              ]}
            >
              <Text style={styles.aboutEmoji}>🎓</Text>
            </View>
            <View style={styles.aboutInfo}>
              <Text style={[styles.aboutTitle, { color: theme.text }]}>
                EduLife Hub
              </Text>
              <Text style={[styles.aboutVersion, { color: theme.textMuted }]}>
                Version 1.0.0 · Tech Force
              </Text>
            </View>
            <Badge color={theme.accentGreen}>BETA</Badge>
          </View>
        </Card>

        {/* Sign Out Button */}
        <Pressable
          style={[
            styles.signOutBtn,
            {
              backgroundColor: `${theme.accentRed}10`,
              borderColor: `${theme.accentRed}30`,
            },
          ]}
        >
          <Icon name="logout" size={16} color={theme.accentRed} />
          <Text style={[styles.signOutText, { color: theme.accentRed }]}>
            Sign Out
          </Text>
        </Pressable>
      </ScrollView>

      {/* Saved Toast */}
      {saved && (
        <View
          style={[
            styles.savedToast,
            {
              backgroundColor: theme.accentGreen,
            },
          ]}
        >
          <Icon name="check" size={13} color="#fff" />
          <Text style={styles.savedText}>Saved</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

interface SectionHeaderProps {
  icon: string;
  title: string;
  color: string;
}

function SectionHeader({ icon, title, color }: SectionHeaderProps) {
  const { theme } = useApp();
  return (
    <View style={styles.sectionHeader}>
      <View
        style={[
          styles.headerIcon,
          {
            backgroundColor: `${color}20`,
          },
        ]}
      >
        <Icon name={icon} size={15} color={color} />
      </View>
      <Text style={[styles.headerTitle, { color: theme.text }]}>{title}</Text>
    </View>
  );
}

interface SettingRowProps {
  label: string;
  children: React.ReactNode;
}

function SettingRow({ label, children }: SettingRowProps) {
  const { theme } = useApp();
  return (
    <View
      style={[
        styles.settingRow,
        {
          borderBottomColor: theme.border,
        },
      ]}
    >
      <Text style={[styles.settingLabel, { color: theme.text }]}>{label}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
  },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontWeight: "800",
    fontSize: 17,
  },
  profileLevel: {
    fontSize: 12,
    marginTop: 2,
  },
  profileUniv: {
    fontSize: 11,
    marginTop: 2,
  },
  editBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  menuCard: {
    paddingHorizontal: 0,
    paddingVertical: 0,
    marginHorizontal: 16,
    marginBottom: 16,
    overflow: "hidden",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingVertical: 14,
    gap: 14,
  },
  menuIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  menuLabel: {
    flex: 1,
    fontWeight: "600",
    fontSize: 14,
  },
  backHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 16,
    marginBottom: 20,
    gap: 12,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "800",
  },
  sectionContent: {
    paddingHorizontal: 16,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 14,
  },
  headerIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    fontWeight: "700",
    fontSize: 15,
  },
  fieldContainer: {
    paddingBottom: 14,
    marginBottom: 14,
    borderBottomWidth: 1,
  },
  fieldLabel: {
    fontSize: 11,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: 6,
  },
  fieldInput: {
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 9,
    paddingHorizontal: 12,
    fontSize: 13,
  },
  settingGroup: {
    paddingBottom: 14,
    marginBottom: 14,
  },
  groupLabel: {
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 10,
  },
  themeGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  themeOption: {
    flex: 1,
    minWidth: "48%",
    borderRadius: 14,
    padding: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  themePreview: {
    width: 20,
    height: 20,
    borderRadius: 6,
  },
  themeName: {
    flex: 1,
    fontSize: 12,
    fontWeight: "700",
  },
  colorGrid: {
    flexDirection: "row",
    justifyContent: "space-around",
    gap: 10,
  },
  colorOption: {
    alignItems: "center",
    gap: 5,
  },
  colorDot: {
    width: 34,
    height: 34,
    borderRadius: 17,
  },
  colorLabel: {
    fontSize: 9,
    fontWeight: "600",
  },
  chipRow: {
    flexDirection: "row",
    gap: 8,
  },
  chip: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 99,
  },
  chipText: {
    fontSize: 12,
    fontWeight: "600",
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: 14,
    marginBottom: 14,
    borderBottomWidth: 1,
  },
  settingLabel: {
    fontSize: 13,
    fontWeight: "600",
    flex: 1,
  },
  infoBox: {
    flexDirection: "row",
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    alignItems: "center",
    gap: 8,
  },
  infoText: {
    fontSize: 12,
  },
  aboutCard: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
  aboutContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  aboutIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  aboutEmoji: {
    fontSize: 20,
  },
  aboutInfo: {
    flex: 1,
  },
  aboutTitle: {
    fontWeight: "700",
    fontSize: 14,
  },
  aboutVersion: {
    fontSize: 11,
  },
  signOutBtn: {
    marginHorizontal: 16,
    borderWidth: 1,
    borderRadius: 16,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginBottom: 100,
  },
  signOutText: {
    fontWeight: "700",
    fontSize: 14,
  },
  savedToast: {
    position: "absolute",
    bottom: 80,
    left: "50%",
    marginLeft: -60,
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 99,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },
  savedText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 12,
  },
});
