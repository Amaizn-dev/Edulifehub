import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useApp } from "../../context/AppContext";
import type { AvatarProps } from "../../types";

/**
 * Avatar component
 */
export function Avatar({ initials, color, size = 36 }: AvatarProps) {
  const { theme } = useApp();
  const avatarColor = color || theme.primary;

  return (
    <View
      style={[
        styles.avatar,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: `${avatarColor}25`,
          borderColor: `${avatarColor}50`,
          borderWidth: 2,
        },
      ]}
    >
      <Text
        style={[
          styles.text,
          {
            color: avatarColor,
            fontSize: size * 0.33,
          },
        ]}
      >
        {initials}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    justifyContent: "center",
    alignItems: "center",
    fontWeight: "700",
  },
  text: {
    fontWeight: "700",
  },
});
