import React, { useState } from "react";
import {
    Pressable,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { Badge, Card } from "../../components/ui";
import { useApp } from "../../context/AppContext";

/**
 * Planner Screen - Academic schedule
 */
export default function PlannerScreen() {
  const { theme } = useApp();
  const [activeDay, setActiveDay] = useState(2);

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const events = [
    {
      time: "08:00–10:00",
      title: "Data Structures",
      type: "Lecture",
      venue: "LT 3",
      color: theme.primary,
    },
    {
      time: "10:30–11:30",
      title: "Study Group – MTH 201",
      type: "Study",
      venue: "Library R2",
      color: theme.accentPurple,
    },
    {
      time: "12:00–14:00",
      title: "Engineering Maths",
      type: "Lecture",
      venue: "AUD 1",
      color: theme.primary,
    },
    {
      time: "14:30–15:00",
      title: "Assignment Deadline",
      type: "Task",
      venue: "Online Portal",
      color: theme.accentRed,
    },
    {
      time: "16:00–17:30",
      title: "Technical Writing",
      type: "Lecture",
      venue: "SS 204",
      color: theme.accentGreen,
    },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.text }]}>
            Smart Planner
          </Text>
          <Text style={[styles.subtitle, { color: theme.textMuted }]}>
            Your academic schedule & reminders
          </Text>
        </View>

        {/* Week Selector */}
        <Card style={styles.weekCard}>
          <View style={styles.monthHeader}>
            <Text style={[styles.monthText, { color: theme.text }]}>
              March 2026
            </Text>
            <Badge>Week 10</Badge>
          </View>
          <View style={styles.daysRow}>
            {days.map((day, i) => (
              <Pressable
                key={i}
                onPress={() => setActiveDay(i)}
                style={[
                  styles.dayBtn,
                  {
                    backgroundColor:
                      activeDay === i ? theme.primary : theme.bgCardAlt,
                    borderColor: activeDay === i ? theme.primary : theme.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.dayLabel,
                    {
                      color: activeDay === i ? "#fff" : theme.textMuted,
                    },
                  ]}
                >
                  {day}
                </Text>
                <Text
                  style={[
                    styles.dayNumber,
                    {
                      color: activeDay === i ? "#fff" : theme.text,
                    },
                  ]}
                >
                  {10 + i}
                </Text>
                {i === 2 && (
                  <View
                    style={[
                      styles.dayIndicator,
                      {
                        backgroundColor:
                          activeDay === i ? "#fff" : theme.accent,
                      },
                    ]}
                  />
                )}
              </Pressable>
            ))}
          </View>
        </Card>

        {/* Events Timeline */}
        <View style={styles.eventsSection}>
          <Text style={[styles.sectionTitle, { color: theme.textMuted }]}>
            Wednesday's Schedule
          </Text>
          <View style={styles.timeline}>
            {/* Timeline Line */}
            <View
              style={[
                styles.timelineLine,
                {
                  backgroundColor: `${theme.primary}80`,
                },
              ]}
            />

            {events.map((event, i) => (
              <View key={i} style={styles.eventItem}>
                {/* Timeline Dot */}
                <View
                  style={[
                    styles.timelineDot,
                    {
                      backgroundColor: event.color,
                      borderColor: theme.bg,
                      shadowColor: event.color,
                    },
                  ]}
                />

                {/* Event Card */}
                <Card style={[styles.eventCard]}>
                  <View style={styles.eventContent}>
                    <View style={styles.eventTextContent}>
                      <Text style={[styles.eventTitle, { color: theme.text }]}>
                        {event.title}
                      </Text>
                      <Text
                        style={[styles.eventTime, { color: theme.textMuted }]}
                      >
                        {event.time}
                      </Text>
                      <Text
                        style={[styles.eventVenue, { color: theme.textMuted }]}
                      >
                        {event.venue}
                      </Text>
                    </View>
                    <Badge color={event.color}>{event.type}</Badge>
                  </View>
                </Card>
              </View>
            ))}
          </View>
        </View>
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
    paddingHorizontal: 20,
    paddingTop: 16,
    marginBottom: 14,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
  },
  weekCard: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
  monthHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  monthText: {
    fontWeight: "700",
    fontSize: 14,
  },
  daysRow: {
    flexDirection: "row",
    gap: 6,
  },
  dayBtn: {
    flex: 1,
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 4,
    alignItems: "center",
    borderWidth: 1,
  },
  dayLabel: {
    fontSize: 10,
    fontWeight: "600",
  },
  dayNumber: {
    fontSize: 14,
    fontWeight: "800",
    marginTop: 4,
  },
  dayIndicator: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginTop: 4,
  },
  eventsSection: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.5,
    textTransform: "uppercase",
    marginBottom: 10,
  },
  timeline: {
    marginLeft: 24,
    position: "relative",
  },
  timelineLine: {
    position: "absolute",
    left: -18,
    top: 10,
    bottom: 10,
    width: 2,
    borderRadius: 99,
  },
  eventItem: {
    marginBottom: 10,
    position: "relative",
  },
  timelineDot: {
    position: "absolute",
    left: -27,
    top: 16,
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 2,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
    elevation: 2,
  },
  eventCard: {
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  eventContent: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 10,
  },
  eventTextContent: {
    flex: 1,
  },
  eventTitle: {
    fontWeight: "700",
    fontSize: 13,
  },
  eventTime: {
    fontSize: 11,
    marginTop: 3,
  },
  eventVenue: {
    fontSize: 11,
    marginTop: 2,
  },
});
