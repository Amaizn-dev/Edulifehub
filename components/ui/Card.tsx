import React from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import { useApp } from "../../context/AppContext";

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  onClick?: () => void;
}

/**
 * Card component
 */
export function Card({ children, style, onClick }: CardProps) {
  const { theme } = useApp();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.bgCard,
          borderColor: theme.border,
        },
        style,
      ]}
      onTouchEnd={onClick}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 20,
    padding: 16,
    overflow: "hidden",
  },
});
