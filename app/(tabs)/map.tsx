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
import { Badge, Card, Icon, ProgressBar } from "../../components/ui";
import { useApp } from "../../context/AppContext";

/**
 * Map Screen - Campus navigation
 */
export default function MapScreen() {
  const { theme, settings } = useApp();
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "ATM", "Food", "Health", "Cyber", "Market"];
  const services = [
    {
      name: "GTBank ATM",
      type: "ATM",
      dist: "120m",
      open: true,
      color: theme.accent,
    },
    {
      name: "Mama Titi Kitchen",
      type: "Food",
      dist: "80m",
      open: true,
      color: theme.accentGreen,
    },
    {
      name: "Campus Pharmacy",
      type: "Health",
      dist: "250m",
      open: true,
      color: theme.accentRed,
    },
    {
      name: "NetZone Cybercafé",
      type: "Cyber",
      dist: "340m",
      open: false,
      color: theme.primary,
    },
    {
      name: "Student Market",
      type: "Market",
      dist: "500m",
      open: true,
      color: theme.accentPurple,
    },
  ];

  const shuttles = [
    {
      name: "Yayi – Main Gate",
      eta: "4 min",
      cap: "Low",
      color: theme.accentGreen,
    },
    {
      name: "Korope – Faculty Loop",
      eta: "12 min",
      cap: "High",
      color: theme.accentRed,
    },
    {
      name: "Shuttle B – Hostel",
      eta: "7 min",
      cap: "Medium",
      color: theme.accent,
    },
  ];

  const filtered =
    selectedCategory === "All"
      ? services
      : services.filter((s) => s.type === selectedCategory);

  const getServiceIcon = (type: string) => {
    switch (type) {
      case "ATM":
        return "atm";
      case "Food":
        return "star";
      case "Health":
        return "droplet";
      case "Cyber":
        return "wifi";
      default:
        return "pin";
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.text }]}>Campus Map</Text>
          <Text style={[styles.subtitle, { color: theme.textMuted }]}>
            Navigate campus & discover services
          </Text>
        </View>

        {/* Search Bar */}
        <View
          style={[
            styles.searchContainer,
            {
              backgroundColor: theme.bgCard,
              borderColor: theme.border,
            },
          ]}
        >
          <Icon name="search" size={16} color={theme.textMuted} />
          <TextInput
            placeholder="Search locations, services..."
            placeholderTextColor={theme.textMuted}
            style={[styles.searchInput, { color: theme.text }]}
          />
        </View>

        {/* Map Placeholder */}
        <Card style={styles.mapPlaceholder}>
          <Text style={[styles.mapText, { color: theme.textMuted }]}>
            🗺️ Campus Map (Interactive map would go here)
          </Text>
        </Card>

        {/* Category Filter */}
        <View style={styles.categoriesContainer}>
          {categories.map((cat) => (
            <Pressable
              key={cat}
              onPress={() => setSelectedCategory(cat)}
              style={[
                styles.categoryBtn,
                {
                  backgroundColor:
                    selectedCategory === cat ? theme.primary : theme.bgCard,
                  borderColor:
                    selectedCategory === cat ? theme.primary : theme.border,
                },
              ]}
            >
              <Text
                style={[
                  styles.categoryLabel,
                  {
                    color: selectedCategory === cat ? "#fff" : theme.textMuted,
                  },
                ]}
              >
                {cat}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Nearby Services */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textMuted }]}>
            Nearby Services
          </Text>
          <View style={styles.servicesList}>
            {filtered.map((service, i) => (
              <Card key={i} style={[styles.serviceCard, { paddingBottom: 0 }]}>
                <View style={styles.serviceContent}>
                  <View
                    style={[
                      styles.serviceIcon,
                      {
                        backgroundColor: `${service.color}18`,
                        borderColor: `${service.color}30`,
                      },
                    ]}
                  >
                    <Icon
                      name={getServiceIcon(service.type)}
                      size={18}
                      color={service.color}
                    />
                  </View>
                  <View style={styles.serviceInfo}>
                    <Text style={[styles.serviceName, { color: theme.text }]}>
                      {service.name}
                    </Text>
                    <Text
                      style={[
                        styles.serviceDetails,
                        { color: theme.textMuted },
                      ]}
                    >
                      {service.type} · {service.dist} away
                    </Text>
                  </View>
                  <View style={styles.serviceActions}>
                    <Badge
                      color={service.open ? theme.accentGreen : theme.accentRed}
                    >
                      {service.open ? "OPEN" : "CLOSED"}
                    </Badge>
                    <Pressable
                      style={[
                        styles.navigateBtn,
                        {
                          backgroundColor: `${service.color}20`,
                          borderColor: `${service.color}40`,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.navigateBtnText,
                          {
                            color: service.color,
                          },
                        ]}
                      >
                        Navigate
                      </Text>
                    </Pressable>
                  </View>
                </View>
              </Card>
            ))}
          </View>
        </View>

        {/* Live Shuttle Tracker */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textMuted }]}>
            Live Shuttle Tracker
          </Text>
          <View style={styles.servicesList}>
            {shuttles.map((shuttle, i) => (
              <Card
                key={i}
                style={[
                  styles.serviceCard,
                  {
                    borderColor: `${shuttle.color}20`,
                  },
                ]}
              >
                <View style={styles.shuttleContent}>
                  <View
                    style={[
                      styles.shuttleIcon,
                      {
                        backgroundColor: `${shuttle.color}20`,
                        borderColor: `${shuttle.color}40`,
                      },
                    ]}
                  >
                    <Icon name="bus" size={18} color={shuttle.color} />
                  </View>
                  <View style={styles.shuttleInfo}>
                    <Text style={[styles.shuttleName, { color: theme.text }]}>
                      {shuttle.name}
                    </Text>
                    {settings.showCrowdLevel && (
                      <Text
                        style={[
                          styles.shuttleDetails,
                          { color: theme.textMuted },
                        ]}
                      >
                        Crowd:{" "}
                        <Text style={{ color: shuttle.color }}>
                          {shuttle.cap}
                        </Text>
                      </Text>
                    )}
                  </View>
                  <View style={styles.ShuttleETA}>
                    <Text
                      style={[
                        styles.eta,
                        {
                          color: shuttle.color,
                        },
                      ]}
                    >
                      {shuttle.eta}
                    </Text>
                    <Text style={[styles.etaLabel, { color: theme.textDim }]}>
                      ETA
                    </Text>
                  </View>
                </View>
                {settings.showCrowdLevel && (
                  <View style={styles.crowdLevelContainer}>
                    <ProgressBar
                      value={
                        shuttle.cap === "Low"
                          ? 25
                          : shuttle.cap === "Medium"
                            ? 60
                            : 85
                      }
                      color={shuttle.color}
                    />
                  </View>
                )}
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
  searchContainer: {
    marginHorizontal: 20,
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
  },
  mapPlaceholder: {
    marginHorizontal: 16,
    marginBottom: 16,
    minHeight: 200,
    justifyContent: "center",
    alignItems: "center",
  },
  mapText: {
    fontSize: 14,
  },
  categoriesContainer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    marginBottom: 16,
    gap: 8,
  },
  categoryBtn: {
    paddingVertical: 7,
    paddingHorizontal: 16,
    borderRadius: 99,
    borderWidth: 1,
  },
  categoryLabel: {
    fontSize: 12,
    fontWeight: "600",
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
    marginBottom: 10,
  },
  servicesList: {
    gap: 8,
  },
  serviceCard: {
    paddingBottom: 0,
  },
  serviceContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  serviceIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
  },
  serviceInfo: {
    flex: 1,
  },
  serviceName: {
    fontWeight: "700",
    fontSize: 13,
  },
  serviceDetails: {
    fontSize: 11,
    marginTop: 2,
  },
  serviceActions: {
    gap: 8,
    alignItems: "flex-end",
  },
  navigateBtn: {
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 3,
    paddingHorizontal: 10,
  },
  navigateBtnText: {
    fontSize: 10,
    fontWeight: "700",
  },
  shuttleContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  shuttleIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
  },
  shuttleInfo: {
    flex: 1,
  },
  shuttleName: {
    fontWeight: "700",
    fontSize: 13,
  },
  shuttleDetails: {
    fontSize: 11,
    marginTop: 2,
  },
  ShuttleETA: {
    alignItems: "flex-end",
  },
  eta: {
    fontWeight: "800",
    fontSize: 18,
  },
  etaLabel: {
    fontSize: 10,
  },
  crowdLevelContainer: {
    marginTop: 10,
  },
});
