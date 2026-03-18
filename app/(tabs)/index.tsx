import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Badge, Card, Icon, ProgressBar, StatPill } from "../../components/ui";
import { useApp } from "../../context/AppContext";

/**
 * Home Screen - Main dashboard
 */
export default function HomeScreen() {
  const router = useRouter();
  const { theme, settings } = useApp();
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const hrs = settings.show24h
    ? time.getHours().toString().padStart(2, "0")
    : (time.getHours() % 12 || 12).toString().padStart(2, "0");
  const mins = time.getMinutes().toString().padStart(2, "0");
  const ampm = settings.show24h ? "" : time.getHours() < 12 ? " AM" : " PM";
  const day = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ][time.getDay()];

  const schedule = [
    {
      time: "08:00",
      subject: "Data Structures",
      room: "LT 3",
      status: "next" as const,
      color: theme.primary,
    },
    {
      time: "10:00",
      subject: "Engineering Maths",
      room: "AUD 1",
      status: "soon" as const,
      color: theme.accentPurple,
    },
    {
      time: "12:00",
      subject: "Technical Writing",
      room: "SS 204",
      status: "" as const,
      color: theme.accentGreen,
    },
  ];

  const allAlerts = [
    {
      icon: "zap",
      text: "Power outage in Hostel B – 2 hrs",
      color: theme.accent,
      time: "Now",
      key: "notifPowerAlerts",
    },
    {
      icon: "droplet",
      text: "Water supply restored – Hall 4",
      color: theme.accentGreen,
      time: "10m",
      key: "notifPowerAlerts",
    },
    {
      icon: "bus",
      text: "Yayi shuttle delayed ~15 mins",
      color: theme.accentRed,
      time: "5m",
      key: "notifShuttleAlerts",
    },
  ];

  const alerts = allAlerts.filter(
    (a) => settings[a.key as keyof typeof settings],
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={[styles.dateText, { color: theme.textMuted }]}>
              {day},{" "}
              {time.toLocaleDateString("en", {
                month: "short",
                day: "numeric",
              })}
            </Text>
            <Text
              style={[
                styles.greeting,
                {
                  color: theme.text,
                  fontSize: settings.compactMode ? 22 : 28,
                },
              ]}
            >
              Good{" "}
              {time.getHours() < 12
                ? "Morning"
                : time.getHours() < 17
                  ? "Afternoon"
                  : "Evening"}{" "}
              👋
            </Text>
            <Text style={[styles.subtitle, { color: theme.textMuted }]}>
              {settings.name}, here's your campus brief
            </Text>
          </View>
          <View style={styles.timeSection}>
            <Text style={[styles.timeDisplay, { color: theme.primary }]}>
              {hrs}:{mins}
              {ampm}
            </Text>
            <Badge color={theme.accentGreen}>● ONLINE</Badge>
          </View>
        </View>

        {/* Weather Stats */}
        {settings.showWeather && (
          <View style={styles.statsRow}>
            <StatPill
              icon="cloud"
              label="Weather"
              value="28°C"
              color={theme.accent}
            />
            <StatPill
              icon="clock"
              label="Next Class"
              value="08:00"
              color={theme.primary}
            />
            <StatPill
              icon="trending"
              label="Today"
              value="3 cls"
              color={theme.accentGreen}
            />
          </View>
        )}

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textMuted }]}>
            Quick Actions
          </Text>
          <View style={styles.quickActionsGrid}>
            {[
              { icon: "map", label: "Navigate", color: theme.primary },
              { icon: "bus", label: "Shuttle", color: theme.accent },
              { icon: "users", label: "Study", color: theme.accentPurple },
              { icon: "bot", label: "AI Chat", color: theme.accentGreen },
            ].map((action) => (
              <Pressable
                key={action.label}
                style={[
                  styles.quickActionBtn,
                  {
                    backgroundColor: `${action.color}12`,
                    borderColor: `${action.color}30`,
                  },
                ]}
              >
                <View
                  style={[
                    styles.quickActionIcon,
                    {
                      backgroundColor: `${action.color}20`,
                    },
                  ]}
                >
                  <Icon name={action.icon} size={18} color={action.color} />
                </View>
                <Text
                  style={[
                    styles.quickActionLabel,
                    {
                      color: theme.textMuted,
                    },
                  ]}
                >
                  {action.label}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Today's Classes */}
        <Card>
          <View style={styles.cardHeader}>
            <Text style={[styles.cardTitle, { color: theme.text }]}>
              Today's Classes
            </Text>
            <Badge>3 Today</Badge>
          </View>
          <View style={styles.classList}>
            {schedule.map((cls, i) => (
              <View
                key={i}
                style={[
                  styles.classItem,
                  {
                    backgroundColor:
                      cls.status === "next"
                        ? `${cls.color}12`
                        : theme.bgCardAlt,
                    borderColor:
                      cls.status === "next" ? `${cls.color}30` : theme.border,
                  },
                ]}
              >
                <View
                  style={[
                    styles.classColorBar,
                    {
                      backgroundColor: cls.color,
                    },
                  ]}
                />
                <View style={styles.classInfo}>
                  <Text style={[styles.classSubject, { color: theme.text }]}>
                    {cls.subject}
                  </Text>
                  <Text
                    style={[styles.classDetails, { color: theme.textMuted }]}
                  >
                    {cls.room} · {cls.time}
                  </Text>
                </View>
                {cls.status === "next" && <Badge color={cls.color}>NEXT</Badge>}
              </View>
            ))}
          </View>
          <View style={styles.progressSection}>
            <ProgressBar value={33} />
            <View style={styles.progressText}>
              <Text style={[styles.progressLabel, { color: theme.textDim }]}>
                1 of 3 done
              </Text>
              <Text style={[styles.progressLabel, { color: theme.textDim }]}>
                2 remaining
              </Text>
            </View>
          </View>
        </Card>

        {/* Alerts */}
        {alerts.length > 0 && (
          <Card>
            <View style={styles.cardHeader}>
              <Text style={[styles.cardTitle, { color: theme.text }]}>
                Campus Alerts
              </Text>
              <View
                style={[
                  styles.alertDot,
                  {
                    backgroundColor: theme.accentRed,
                  },
                ]}
              />
            </View>
            <View style={styles.alertsList}>
              {alerts.map((alert, i) => (
                <View
                  key={i}
                  style={[
                    styles.alertItem,
                    {
                      backgroundColor: `${alert.color}0A`,
                      borderColor: `${alert.color}20`,
                    },
                  ]}
                >
                  <View
                    style={[
                      styles.alertIcon,
                      {
                        backgroundColor: `${alert.color}20`,
                      },
                    ]}
                  >
                    <Icon name={alert.icon} size={15} color={alert.color} />
                  </View>
                  <Text style={[styles.alertText, { color: theme.text }]}>
                    {alert.text}
                  </Text>
                  <Text style={[styles.alertTime, { color: theme.textDim }]}>
                    {alert.time}
                  </Text>
                </View>
              ))}
            </View>
          </Card>
        )}

        {/* Leave Time Advisor */}
        <Card style={{ borderColor: theme.primary, borderWidth: 1 }}>
          <View style={styles.leaveTimeHeader}>
            <View
              style={[
                styles.leaveTimeIcon,
                {
                  backgroundColor: `${theme.primary}25`,
                },
              ]}
            >
              <Icon name="navigation" size={16} color={theme.primary} />
            </View>
            <View>
              <Text style={[styles.leaveTimeTitle, { color: theme.text }]}>
                Leave Time Advisor
              </Text>
              <Text
                style={[styles.leaveTimeSubtitle, { color: theme.textMuted }]}
              >
                Next: Data Structures · LT 3
              </Text>
            </View>
          </View>
          <View style={styles.transportOptions}>
            {[
              {
                label: "Walk",
                time: "22 min",
                icon: "trending",
                cost: "Free",
                color: theme.accentGreen,
                key: "walk",
              },
              {
                label: "Shuttle",
                time: "8 min",
                icon: "bus",
                cost: "₦100",
                color: theme.primary,
                key: "shuttle",
              },
              {
                label: "Bike",
                time: "12 min",
                icon: "navigation",
                cost: "₦150",
                color: theme.accent,
                key: "bike",
              },
            ].map((opt) => (
              <View
                key={opt.key}
                style={[
                  styles.transportOption,
                  {
                    backgroundColor:
                      settings.defaultTransport === opt.key
                        ? `${opt.color}20`
                        : `${opt.color}0A`,
                    borderColor:
                      settings.defaultTransport === opt.key
                        ? `${opt.color}50`
                        : `${opt.color}20`,
                  },
                ]}
              >
                <Icon name={opt.icon} size={16} color={opt.color} />
                <Text
                  style={[
                    styles.transportTime,
                    {
                      color: opt.color,
                    },
                  ]}
                >
                  {opt.time}
                </Text>
                <Text
                  style={[styles.transportLabel, { color: theme.textMuted }]}
                >
                  {opt.label}
                </Text>
                <Text style={[styles.transportCost, { color: theme.textDim }]}>
                  {opt.cost}
                </Text>
                {settings.defaultTransport === opt.key && (
                  <Text
                    style={[
                      styles.defaultBadge,
                      {
                        color: opt.color,
                      },
                    ]}
                  >
                    DEFAULT
                  </Text>
                )}
              </View>
            ))}
          </View>
          <View
            style={[
              styles.leaveTimeInfo,
              {
                backgroundColor: `${theme.accentGreen}10`,
                borderColor: `${theme.accentGreen}25`,
              },
            ]}
          >
            <Icon name="clock" size={13} color={theme.accentGreen} />
            <Text
              style={[styles.leaveTimeInfoText, { color: theme.accentGreen }]}
            >
              Leave by <Text style={{ fontWeight: "bold" }}>07:48 AM</Text> to
              arrive on time
            </Text>
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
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
    paddingHorizontal: 16,
    paddingTop: 20,
    marginBottom: 16,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  dateText: {
    fontSize: 12,
    letterSpacing: 1.5,
    textTransform: "uppercase",
    marginBottom: 4,
  },
  greeting: {
    fontWeight: "800",
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    marginTop: 4,
  },
  timeSection: {
    alignItems: "flex-end",
    gap: 4,
  },
  timeDisplay: {
    fontSize: 28,
    fontWeight: "800",
  },
  statsRow: {
    flexDirection: "row",
    paddingHorizontal: 16,
    marginBottom: 16,
    gap: 10,
  },
  section: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.5,
    textTransform: "uppercase",
    marginBottom: 12,
  },
  quickActionsGrid: {
    flexDirection: "row",
    gap: 10,
  },
  quickActionBtn: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 8,
    alignItems: "center",
    gap: 8,
  },
  quickActionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  quickActionLabel: {
    fontSize: 11,
    fontWeight: "600",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  cardTitle: {
    fontWeight: "700",
    fontSize: 15,
  },
  classList: {
    gap: 10,
    marginBottom: 14,
  },
  classItem: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 12,
    gap: 12,
  },
  classColorBar: {
    width: 3,
    height: 36,
    borderRadius: 99,
  },
  classInfo: {
    flex: 1,
  },
  classSubject: {
    fontWeight: "700",
    fontSize: 13,
  },
  classDetails: {
    fontSize: 11,
    marginTop: 2,
  },
  progressSection: {
    marginTop: 14,
    gap: 6,
  },
  progressText: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  progressLabel: {
    fontSize: 10,
  },
  alertDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    shadowColor: "currentColor",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 2,
  },
  alertsList: {
    gap: 8,
  },
  alertItem: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    gap: 12,
  },
  alertIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: "center",
    alignItems: "center",
  },
  alertText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
  },
  alertTime: {
    fontSize: 10,
  },
  leaveTimeHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 12,
  },
  leaveTimeIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  leaveTimeTitle: {
    fontWeight: "700",
    fontSize: 14,
  },
  leaveTimeSubtitle: {
    fontSize: 11,
  },
  transportOptions: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 12,
  },
  transportOption: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 8,
    alignItems: "center",
    gap: 6,
  },
  transportTime: {
    fontWeight: "700",
    fontSize: 13,
    marginTop: 6,
  },
  transportLabel: {
    fontSize: 10,
  },
  transportCost: {
    fontSize: 10,
    marginTop: 1,
  },
  defaultBadge: {
    fontSize: 8,
    fontWeight: "700",
    marginTop: 3,
  },
  leaveTimeInfo: {
    flexDirection: "row",
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
    alignItems: "center",
    gap: 8,
  },
  leaveTimeInfoText: {
    fontSize: 12,
  },
});
