import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useApp } from "../../context/AppContext";
import type { BadgeProps } from "../../types";

/**
 * Badge component
 */
export function Badge({ children, color, bg }: BadgeProps) {
  const { theme } = useApp();
  const badgeColor = color || theme.primary;
  const badgeBg = bg || `${badgeColor}20`;

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: badgeBg,
          borderColor: `${badgeColor}33`,
        },
      ]}
    >
      <Text
        style={[
          styles.badgeText,
          {
            color: badgeColor,
          },
        ]}
      >
        {children}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});
