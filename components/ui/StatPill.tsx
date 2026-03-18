import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useApp } from "../../context/AppContext";
import { Icon } from "./Icon";

interface StatPillProps {
  icon: string;
  label: string;
  value: string;
  color: string;
}

/**
 * StatPill component
 */
export function StatPill({ icon, label, value, color }: StatPillProps) {
  const { theme } = useApp();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: `${color}15`,
          borderColor: `${color}30`,
        },
      ]}
    >
      <Icon name={icon} size={16} color={color} />
      <View style={styles.content}>
        <Text
          style={[
            styles.value,
            {
              color,
            },
          ]}
        >
          {value}
        </Text>
        <Text
          style={[
            styles.label,
            {
              color: theme.textMuted,
            },
          ]}
        >
          {label}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    borderWidth: 1,
    borderRadius: 14,
    padding: 10,
    paddingHorizontal: 14,
    flex: 1,
  },
  content: {
    marginLeft: 4,
  },
  value: {
    fontWeight: "700",
    fontSize: 15,
  },
  label: {
    fontSize: 10,
    marginTop: 1,
  },
});
