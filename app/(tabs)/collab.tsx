import React from "react";
import {
    Pressable,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { Avatar, Card, Icon } from "../../components/ui";
import { useApp } from "../../context/AppContext";

/**
 * Collab Screen - Study groups
 */
export default function CollabScreen() {
  const { theme } = useApp();

  const groups = [
    {
      name: "MTH 201 Squad",
      course: "Engineering Maths",
      members: 8,
      next: "Today 10:30 AM",
      active: true,
      color: theme.accentPurple,
    },
    {
      name: "CSC 301 Coders",
      course: "Data Structures",
      members: 5,
      next: "Thu 2 PM",
      active: false,
      color: theme.primary,
    },
    {
      name: "EEE Lab Prep",
      course: "Circuit Theory",
      members: 4,
      next: "Fri 4 PM",
      active: false,
      color: theme.accent,
    },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.text }]}>
            Study Collab
          </Text>
          <Text style={[styles.subtitle, { color: theme.textMuted }]}>
            Connect, collaborate and grow together
          </Text>
        </View>

        {/* Create Group Card */}
        <Card
          style={{
            marginHorizontal: 16,
            marginBottom: 16,
            borderColor: theme.accentPurple,
            borderWidth: 1,
          }}
        >
          <View style={styles.createContent}>
            <View
              style={[
                styles.createIcon,
                {
                  backgroundColor: `${theme.accentPurple}30`,
                },
              ]}
            >
              <Icon name="plus" size={20} color={theme.accentPurple} />
            </View>
            <View style={styles.createText}>
              <Text style={[styles.createTitle, { color: theme.text }]}>
                Create a Study Group
              </Text>
              <Text style={[styles.createSubtitle, { color: theme.textMuted }]}>
                Invite coursemates and collaborate smarter
              </Text>
            </View>
            <Icon name="chevron" size={16} color={theme.accentPurple} />
          </View>
        </Card>

        {/* Groups List */}
        <View style={styles.groupsSection}>
          <Text style={[styles.sectionTitle, { color: theme.textMuted }]}>
            My Groups
          </Text>
          <View style={styles.groupsList}>
            {groups.map((group, i) => (
              <Card key={i} style={[styles.groupCard]}>
                {/* Group Header */}
                <View style={styles.groupHeader}>
                  <View style={styles.groupAvatarSection}>
                    <Avatar
                      initials={group.name
                        .split(" ")
                        .map((w) => w[0])
                        .join("")
                        .slice(0, 2)}
                      color={group.color}
                      size={44}
                    />
                    <View style={styles.groupInfo}>
                      <View style={styles.groupNameRow}>
                        <Text style={[styles.groupName, { color: theme.text }]}>
                          {group.name}
                        </Text>
                        {group.active && (
                          <View
                            style={[
                              styles.activeDot,
                              {
                                backgroundColor: theme.accentGreen,
                                shadowColor: theme.accentGreen,
                              },
                            ]}
                          />
                        )}
                      </View>
                      <Text
                        style={[styles.groupCourse, { color: theme.textMuted }]}
                      >
                        {group.course}
                      </Text>
                      <Text
                        style={[
                          styles.groupStatus,
                          {
                            color: group.active ? group.color : theme.textDim,
                          },
                        ]}
                      >
                        {group.active ? "📍 Active now" : `Next: ${group.next}`}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.memberCount}>
                    <Text style={[styles.memberNumber, { color: group.color }]}>
                      {group.members}
                    </Text>
                    <Text
                      style={[styles.memberLabel, { color: theme.textDim }]}
                    >
                      members
                    </Text>
                  </View>
                </View>

                {/* Group Footer */}
                <View
                  style={[
                    styles.groupFooter,
                    {
                      borderTopColor: theme.border,
                    },
                  ]}
                >
                  <View style={styles.memberAvatars}>
                    {["A", "B", "C", "D"].map((m, j) => (
                      <View
                        key={j}
                        style={{ marginLeft: j > 0 ? -8 : 0, zIndex: 4 - j }}
                      >
                        <Avatar initials={m} color={group.color} size={26} />
                      </View>
                    ))}
                  </View>
                  <Pressable
                    style={[
                      styles.chatBtn,
                      {
                        backgroundColor: `${group.color}20`,
                        borderColor: `${group.color}40`,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.chatBtnText,
                        {
                          color: group.color,
                        },
                      ]}
                    >
                      Open Chat
                    </Text>
                  </Pressable>
                </View>
              </Card>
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
  createCard: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
  createContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  createIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
  },
  createText: {
    flex: 1,
  },
  createTitle: {
    fontWeight: "700",
    fontSize: 14,
  },
  createSubtitle: {
    fontSize: 12,
    marginTop: 2,
  },
  groupsSection: {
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
  groupsList: {
    gap: 10,
  },
  groupCard: {
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  groupHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    marginBottom: 12,
  },
  groupAvatarSection: {
    flex: 1,
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  groupInfo: {
    flex: 1,
  },
  groupNameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  groupName: {
    fontWeight: "700",
    fontSize: 14,
  },
  activeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 3,
    elevation: 2,
  },
  groupCourse: {
    fontSize: 11,
    marginTop: 2,
  },
  groupStatus: {
    fontSize: 11,
    marginTop: 3,
  },
  memberCount: {
    alignItems: "flex-end",
  },
  memberNumber: {
    fontSize: 12,
    fontWeight: "700",
  },
  memberLabel: {
    fontSize: 10,
  },
  groupFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 10,
    borderTopWidth: 1,
  },
  memberAvatars: {
    flexDirection: "row",
    alignItems: "center",
  },
  chatBtn: {
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 5,
    paddingHorizontal: 14,
  },
  chatBtnText: {
    fontWeight: "700",
    fontSize: 11,
  },
});
