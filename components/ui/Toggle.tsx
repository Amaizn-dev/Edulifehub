import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { useApp } from "../../context/AppContext";
import type { ToggleProps } from "../../types";

/**
 * Toggle component
 */
export function Toggle({ value, onChange }: ToggleProps) {
  const { theme } = useApp();

  return (
    <Pressable
      onPress={() => onChange(!value)}
      style={[
        styles.toggle,
        {
          backgroundColor: value ? theme.primary : theme.border,
        },
      ]}
    >
      <View
        style={[
          styles.thumb,
          {
            transform: value ? [{ translateX: 20 }] : [{ translateX: 0 }],
          },
        ]}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  toggle: {
    width: 46,
    height: 26,
    borderRadius: 99,
    justifyContent: "center",
    paddingHorizontal: 3,
  },
  thumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.25,
    shadowRadius: 2,
    elevation: 2,
  },
});
