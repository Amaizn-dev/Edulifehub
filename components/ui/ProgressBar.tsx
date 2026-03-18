import React from "react";
import { StyleSheet, View } from "react-native";
import { useApp } from "../../context/AppContext";
import type { ProgressBarProps } from "../../types";

/**
 * ProgressBar component
 */
export function ProgressBar({ value, color, height = 4 }: ProgressBarProps) {
  const { theme } = useApp();
  const progressColor = color || theme.primary;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.border,
          height,
        },
      ]}
    >
      <View
        style={[
          styles.progress,
          {
            width: `${value}%`,
            backgroundColor: progressColor,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 99,
    overflow: "hidden",
  },
  progress: {
    borderRadius: 99,
  },
});
