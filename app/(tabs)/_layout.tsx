import { Tabs } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";
import { Icon } from "../../components/ui";
import { useApp } from "../../context/AppContext";

/**
 * Bottom Tab Navigation
 */
function TabBar() {
  const { theme } = useApp();
  const tabs = [
    { icon: "home", label: "Home", href: "/(tabs)" },
    { icon: "map", label: "Map", href: "/(tabs)/map" },
    { icon: "calendar", label: "Planner", href: "/(tabs)/planner" },
    { icon: "users", label: "Collab", href: "/(tabs)/collab" },
    { icon: "bot", label: "AI", href: "/(tabs)/ai" },
    { icon: "settings", label: "Settings", href: "/(tabs)/settings" },
  ];

  return (
    <View
      style={[
        styles.tabBar,
        {
          backgroundColor: `${theme.navBg}F5`,
          borderTopColor: theme.border,
        },
      ]}
    >
      {tabs.map((tab, index) => (
        <View key={index} style={styles.tab}>
          <Icon name={tab.icon} size={20} color={theme.textDim} />
        </View>
      ))}
    </View>
  );
}

/**
 * Tabs Layout
 */
export default function TabsLayout() {
  const { theme } = useApp();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.textDim,
        tabBarStyle: {
          backgroundColor: theme.navBg,
          borderTopColor: theme.border,
          borderTopWidth: 1,
          paddingBottom: 20,
          paddingTop: 8,
          height: 80,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <Icon name="home" size={20} color={color} />
          ),
          tabBarLabel: "Home",
        }}
      />
      <Tabs.Screen
        name="map"
        options={{
          title: "Map",
          tabBarIcon: ({ color }) => (
            <Icon name="map" size={20} color={color} />
          ),
          tabBarLabel: "Map",
        }}
      />
      <Tabs.Screen
        name="planner"
        options={{
          title: "Planner",
          tabBarIcon: ({ color }) => (
            <Icon name="calendar" size={20} color={color} />
          ),
          tabBarLabel: "Planner",
        }}
      />
      <Tabs.Screen
        name="collab"
        options={{
          title: "Collab",
          tabBarIcon: ({ color }) => (
            <Icon name="users" size={20} color={color} />
          ),
          tabBarLabel: "Collab",
        }}
      />
      <Tabs.Screen
        name="ai"
        options={{
          title: "AI",
          tabBarIcon: ({ color }) => (
            <Icon name="bot" size={20} color={color} />
          ),
          tabBarLabel: "AI",
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ color }) => (
            <Icon name="settings" size={20} color={color} />
          ),
          tabBarLabel: "Settings",
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    height: 80,
    borderTopWidth: 1,
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
