import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    Animated,
    Pressable,
    SafeAreaView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { Icon } from "../components/ui";

/**
 * Splash Screen with animated introduction
 */
export default function SplashScreen() {
  const router = useRouter();
  const [phase, setPhase] = useState(0);
  const scaleAnim = React.useRef(new Animated.Value(0.4)).current;
  const opacityAnim = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Logo entrance
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();

    const timers = [
      setTimeout(() => setPhase(1), 600),
      setTimeout(() => setPhase(2), 1400),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const handleGetStarted = () => {
    setPhase(3);
    setTimeout(() => {
      router.replace("/(tabs)");
    }, 700);
  };

  const features = [
    { icon: "mapPin", label: "Smart Navigation" },
    { icon: "bus", label: "Shuttle Tracker" },
    { icon: "bookOpen", label: "Study Planner" },
    { icon: "users", label: "Collab Groups" },
    { icon: "bot", label: "AI Companion" },
    { icon: "zap", label: "Campus Alerts" },
  ];

  return (
    <LinearGradient colors={["#060A14", "#0A0E1A"]} style={styles.container}>
      <SafeAreaView style={styles.content}>
        {/* Logo */}
        <Animated.View
          style={[
            styles.logoContainer,
            {
              transform: [{ scale: scaleAnim }],
              opacity: opacityAnim,
            },
          ]}
        >
          <LinearGradient
            colors={["#1A2E50", "#0F1E3A"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.logoBg}
          >
            <Icon name="graduationCap" size={52} color="#4F8EF7" />
          </LinearGradient>
        </Animated.View>

        {/* App Name */}
        {phase >= 1 && (
          <View style={styles.nameContainer}>
            <Text style={styles.appName}>
              <Text style={styles.eduText}>Edu</Text>
              <Text style={styles.lifeText}>Life</Text>
              <Text style={[styles.hubText, { marginLeft: 8 }]}>Hub</Text>
            </Text>
            <Text style={styles.tagline}>The Smart Campus Manager</Text>
          </View>
        )}

        {/* Features */}
        {phase >= 2 && (
          <View style={styles.featuresContainer}>
            <View style={styles.featuresGrid}>
              {features.map((f, i) => (
                <View
                  key={i}
                  style={[
                    styles.featurePill,
                    {
                      opacity: phase >= 2 ? 1 : 0,
                    },
                  ]}
                >
                  <Icon name={f.icon} size={15} color="#4F8EF7" />
                  <Text style={styles.featureLabel}>{f.label}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* CTA Button */}
        {phase >= 2 && (
          <View style={styles.ctaContainer}>
            <Pressable
              onPress={handleGetStarted}
              style={({ pressed }) => [
                styles.ctaButton,
                {
                  opacity: pressed ? 0.8 : 1,
                  transform: pressed ? [{ scale: 0.98 }] : [{ scale: 1 }],
                },
              ]}
            >
              <LinearGradient
                colors={["#4F8EF7", "#7B5EF8"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.ctaGradient}
              >
                <Text style={styles.ctaText}>Get Started</Text>
                <View style={styles.ctaIcon}>
                  <Icon name="arrowRight" size={18} color="#fff" />
                </View>
              </LinearGradient>
            </Pressable>
            <Text style={styles.footerText}>
              Built by Tech Force · UniCampus 2026
            </Text>
          </View>
        )}
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 28,
    paddingVertical: 48,
  },
  logoContainer: {
    marginBottom: 28,
  },
  logoBg: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "rgba(79, 142, 247, 0.5)",
    shadowColor: "#4F8EF7",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 30,
    elevation: 10,
  },
  nameContainer: {
    alignItems: "center",
    gap: 10,
  },
  appName: {
    fontSize: 38,
    fontWeight: "800",
    letterSpacing: -1.5,
    lineHeight: 42,
    textAlign: "center",
  },
  eduText: {
    color: "#4F8EF7",
  },
  lifeText: {
    color: "#F0F4FF",
  },
  hubText: {
    color: "#7B5EF8",
    fontWeight: "800",
  },
  tagline: {
    fontSize: 14,
    color: "#8A9BBE",
    marginTop: 10,
    letterSpacing: 2.5,
    textTransform: "uppercase",
    fontWeight: "500",
  },
  featuresContainer: {
    width: "100%",
    marginBottom: 36,
  },
  featuresGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 10,
  },
  featurePill: {
    width: "30%",
    backgroundColor: "rgba(79, 142, 247, 0.07)",
    borderWidth: 1,
    borderColor: "rgba(79, 142, 247, 0.18)",
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 12,
    alignItems: "center",
    gap: 8,
  },
  featureLabel: {
    fontSize: 11,
    color: "#8A9BBE",
    fontWeight: "600",
    lineHeight: 12,
  },
  ctaContainer: {
    width: "100%",
    alignItems: "center",
  },
  ctaButton: {
    width: "100%",
    borderRadius: 20,
    overflow: "hidden",
    marginBottom: 14,
  },
  ctaGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    paddingVertical: 18,
    paddingHorizontal: 24,
  },
  ctaText: {
    fontSize: 17,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: 0.3,
  },
  ctaIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  footerText: {
    fontSize: 11,
    color: "#4B5A7A",
    letterSpacing: 0.3,
  },
});
