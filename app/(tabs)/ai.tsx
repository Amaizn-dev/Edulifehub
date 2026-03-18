import React, { useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { Badge, Icon } from "../../components/ui";
import { useApp } from "../../context/AppContext";
import type { ChatMessage } from "../../types";

/**
 * AI Chat Screen - AI companion
 */
export default function AIScreen() {
  const { theme } = useApp();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      from: "ai",
      text: "Hey! 👋 I'm your EduLife AI companion. Ask me anything about your schedule, campus routes, study tips, or hostel updates.",
    },
    {
      from: "user",
      text: "What time should I leave for my 8AM lecture?",
    },
    {
      from: "ai",
      text: "Based on your hostel location and current shuttle status, I recommend leaving by 7:42 AM. The Yayi shuttle runs every 10 mins and takes ~6 mins.",
    },
  ]);
  const [input, setInput] = useState("");

  const suggestions = [
    "Is the ATM near Faculty open?",
    "Study groups for MTH 201",
    "Power outages today?",
    "Best cafeteria time?",
  ];

  const handleSend = () => {
    if (!input.trim()) return;
    const message = input;
    setInput("");
    setMessages((prev) => [...prev, { from: "user", text: message }]);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          from: "ai",
          text: "Processing your request. Based on current campus data, I'll have a smart recommendation shortly! 🎓",
        },
      ]);
    }, 800);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
        {/* Header */}
        <View style={styles.header}>
          <View
            style={[
              styles.headerIcon,
              {
                backgroundColor: `${theme.accentGreen}30`,
                borderColor: `${theme.accentGreen}50`,
              },
            ]}
          >
            <Icon name="bot" size={22} color={theme.accentGreen} />
          </View>
          <View style={styles.headerText}>
            <Text style={[styles.headerTitle, { color: theme.text }]}>
              EduLife AI
            </Text>
            <Text style={[styles.headerStatus, { color: theme.accentGreen }]}>
              ● Always here for you
            </Text>
          </View>
          <Badge color={theme.accentGreen}>SMART</Badge>
        </View>

        {/* Messages */}
        <ScrollView
          contentContainerStyle={styles.messagesContainer}
          showsVerticalScrollIndicator={false}
        >
          {messages.map((msg, i) => (
            <View
              key={i}
              style={[
                styles.messageRow,
                {
                  justifyContent:
                    msg.from === "user" ? "flex-end" : "flex-start",
                },
              ]}
            >
              {msg.from === "ai" && (
                <View
                  style={[
                    styles.aiBubble,
                    {
                      backgroundColor: `${theme.accentGreen}20`,
                      borderColor: `${theme.accentGreen}50`,
                    },
                  ]}
                >
                  <Icon name="bot" size={14} color={theme.accentGreen} />
                </View>
              )}
              <View
                style={[
                  styles.messageBubble,
                  {
                    maxWidth: "78%",
                    backgroundColor:
                      msg.from === "user" ? theme.primary : theme.bgCard,
                    borderColor:
                      msg.from === "user" ? "transparent" : theme.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.messageText,
                    {
                      color: msg.from === "user" ? "#fff" : theme.text,
                    },
                  ]}
                >
                  {msg.text}
                </Text>
              </View>
            </View>
          ))}

          {/* Suggestions */}
          <View style={styles.suggestionsSection}>
            <Text style={[styles.suggestionsLabel, { color: theme.textMuted }]}>
              Quick questions
            </Text>
            <View style={styles.suggestionsGrid}>
              {suggestions.map((s, i) => (
                <Pressable
                  key={i}
                  onPress={() => setInput(s)}
                  style={[
                    styles.suggestionBtn,
                    {
                      backgroundColor: theme.bgCard,
                      borderColor: theme.border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.suggestionText,
                      {
                        color: theme.textMuted,
                      },
                    ]}
                  >
                    {s}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        </ScrollView>

        {/* Input Bar */}
        <View
          style={[
            styles.inputBar,
            {
              backgroundColor: theme.navBg,
              borderTopColor: theme.border,
            },
          ]}
        >
          <View
            style={[
              styles.inputContainer,
              {
                backgroundColor: theme.bgCard,
                borderColor: theme.border,
              },
            ]}
          >
            <TextInput
              value={input}
              onChangeText={setInput}
              onSubmitEditing={handleSend}
              placeholder="Ask about campus, schedule, routes..."
              placeholderTextColor={theme.textMuted}
              style={[styles.input, { color: theme.text }]}
            />
            <Pressable
              onPress={handleSend}
              style={[
                styles.sendBtn,
                {
                  backgroundColor: theme.primary,
                },
              ]}
            >
              <Icon name="send" size={14} color="#fff" />
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  headerIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
  },
  headerText: {
    flex: 1,
  },
  headerTitle: {
    fontWeight: "800",
    fontSize: 16,
  },
  headerStatus: {
    fontSize: 11,
    marginTop: 1,
  },
  messagesContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  messageRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginBottom: 12,
    gap: 8,
  },
  aiBubble: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1.5,
    justifyContent: "center",
    alignItems: "center",
  },
  messageBubble: {
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
  },
  messageText: {
    fontSize: 13,
    lineHeight: 20,
  },
  suggestionsSection: {
    marginTop: 12,
  },
  suggestionsLabel: {
    fontSize: 11,
    marginBottom: 8,
    textAlign: "center",
  },
  suggestionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    justifyContent: "center",
  },
  suggestionBtn: {
    borderWidth: 1,
    borderRadius: 99,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  suggestionText: {
    fontSize: 11,
  },
  inputBar: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 99,
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 10,
  },
  input: {
    flex: 1,
    fontSize: 13,
  },
  sendBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: "center",
    alignItems: "center",
  },
});
