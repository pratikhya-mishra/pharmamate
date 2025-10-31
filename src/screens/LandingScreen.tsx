import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function LandingScreen() {
  const navigation = useNavigation();

  // 🌙 Theme State
  const [isDarkMode, setIsDarkMode] = useState(false);
  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  // Animations
  const headerOpacity = useRef(new Animated.Value(0)).current;
  const headerTranslateY = useRef(new Animated.Value(12)).current;
  const cardsTranslateY = useRef(new Animated.Value(20)).current;
  const cardsOpacity = useRef(new Animated.Value(0)).current;
  const buttonScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(headerOpacity, {
          toValue: 1,
          duration: 450,
          useNativeDriver: true,
        }),
        Animated.timing(headerTranslateY, {
          toValue: 0,
          duration: 450,
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.timing(cardsOpacity, {
          toValue: 1,
          duration: 500,
          delay: 80,
          useNativeDriver: true,
        }),
        Animated.timing(cardsTranslateY, {
          toValue: 0,
          duration: 500,
          delay: 80,
          useNativeDriver: true,
        }),
      ]),
      Animated.loop(
        Animated.sequence([
          Animated.timing(buttonScale, {
            toValue: 1.03,
            duration: 900,
            useNativeDriver: true,
          }),
          Animated.timing(buttonScale, {
            toValue: 1,
            duration: 900,
            useNativeDriver: true,
          }),
        ]),
        { iterations: 2 }
      ),
    ]).start();
  }, []);

  const onPressIn = () => {
    Animated.spring(buttonScale, {
      toValue: 0.96,
      useNativeDriver: true,
      friction: 6,
    }).start();
  };
  const onPressOut = () => {
    Animated.spring(buttonScale, {
      toValue: 1,
      useNativeDriver: true,
      friction: 6,
    }).start();
  };

  const themeStyles = isDarkMode ? darkTheme : lightTheme;

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: themeStyles.backgroundColor }]}
    >
      <StatusBar
        barStyle={isDarkMode ? "light-content" : "dark-content"}
        translucent
        backgroundColor="transparent"
      />

      <LinearGradient
        colors={isDarkMode ? ["#0E1A3A", "#1A2C5F"] : ["#FFFFFF", "#F4F9FF"]}
        style={StyleSheet.absoluteFill}
      />

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Top bar */}
        <View style={styles.topBar}>
          <View style={styles.logoWrap}>
            <View
              style={[
                styles.logoIcon,
                { backgroundColor: themeStyles.accentColor },
              ]}
            >
              <MaterialCommunityIcons
                name="shield-plus"
                size={20}
                color="#fff"
              />
            </View>
            <Text style={[styles.logoText, { color: themeStyles.primaryText }]}>
              PharmaMate
            </Text>
          </View>

          {/* 🌙 Toggle Button */}
          <TouchableOpacity onPress={toggleTheme}>
            <Ionicons
              name={isDarkMode ? "sunny" : "moon"}
              size={24}
              color={themeStyles.primaryText}
            />
          </TouchableOpacity>
        </View>

        {/* Header */}
        <Animated.View
          style={{
            opacity: headerOpacity,
            transform: [{ translateY: headerTranslateY }],
            width: "100%",
          }}
        >
          <View style={styles.titleBlock}>
            <Text style={[styles.titleTop, { color: themeStyles.primaryText }]}>
              Smarter Pharmacy,
            </Text>
            <Text
              style={[styles.titleMain, { color: themeStyles.primaryText }]}
            >
              Healthier{"\n"}Outcomes.
            </Text>
          </View>

          <Text style={[styles.subtitle, { color: themeStyles.secondaryText }]}>
            PharmaMate is your AI-powered assistant{"\n"}
            for streamlined pharmacy operations.
          </Text>
        </Animated.View>

        {/* Feature Cards */}
        <Animated.View
          style={{
            opacity: cardsOpacity,
            transform: [{ translateY: cardsTranslateY }],
            width: "100%",
          }}
        >
          <FeatureCard
            icon={
              <MaterialCommunityIcons
                name="archive"
                size={22}
                color="#f6f7fa"
              />
            }
            title="Intelligent Inventory"
            subtitle="AI-driven stock management."
            isDarkMode={isDarkMode}
          />
          <FeatureCard
            icon={
              <MaterialCommunityIcons name="reload" size={22} color="#f6f7fa" />
            }
            title="Predictive Reordering"
            subtitle="Never run out of essentials."
            isDarkMode={isDarkMode}
          />
          <FeatureCard
            icon={
              <MaterialCommunityIcons
                name="chart-line"
                size={22}
                color="#f6f7fa"
              />
            }
            title="Actionable Insights"
            subtitle="Data-driven decisions."
            isDarkMode={isDarkMode}
          />
        </Animated.View>

        {/* CTA */}
        <View style={styles.ctaWrap}>
          <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
            <TouchableOpacity
              activeOpacity={0.9}
              onPressIn={onPressIn}
              onPressOut={onPressOut}
              style={[
                styles.primaryButton,
                { backgroundColor: themeStyles.accentColor },
              ]}
              onPress={() => navigation.navigate("Register" as never)}
            >
              <Text style={styles.primaryButtonText}>
                Experience the Future
              </Text>
            </TouchableOpacity>
          </Animated.View>

          <TouchableOpacity
            style={styles.linkWrap}
            onPress={() => navigation.navigate("Login" as never)}
          >
            <Text style={[styles.linkText, { color: themeStyles.accentColor }]}>
              <Text style={styles.linkTextBold}>Already a member? Log In</Text>
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={[styles.footer, { color: themeStyles.footerText }]}>
          © 2024 PharmaMate Inc. All rights reserved.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function FeatureCard({
  icon,
  title,
  subtitle,
  isDarkMode,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  isDarkMode: boolean;
}) {
  const theme = isDarkMode ? darkTheme : lightTheme;
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.cardBg,
          shadowColor: isDarkMode ? "transparent" : "#0F2669",
        },
      ]}
    >
      <LinearGradient
        colors={["#1354f7", "#4D8DFF"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.cardIcon}
      >
        {icon}
      </LinearGradient>
      <View style={styles.cardText}>
        <Text style={[styles.cardTitle, { color: theme.primaryText }]}>
          {title}
        </Text>
        <Text style={[styles.cardSubtitle, { color: theme.secondaryText }]}>
          {subtitle}
        </Text>
      </View>
    </View>
  );
}

// 🌙 Light & Dark Theme Definitions
const lightTheme = {
  backgroundColor: "#FFFFFF",
  primaryText: "#0F2669",
  secondaryText: "#4A5A78",
  accentColor: "#2E6BFF",
  cardBg: "#FFFFFF",
  footerText: "#9DA7BD",
};

const darkTheme = {
  backgroundColor: "#0B1225",
  primaryText: "#EAF0FF",
  secondaryText: "#A8B4D4",
  accentColor: "#4D8DFF",
  cardBg: "#1A2444",
  footerText: "#7E8AAC",
};

// Styles (same as before)
const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: {
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: Platform.OS === "android" ? 50 : 18,
    paddingBottom: 40,
  },
  topBar: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 22,
  },
  logoWrap: { flexDirection: "row", alignItems: "center" },
  logoIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  logoText: { fontSize: 18, fontWeight: "700" },
  subtitle: {
    marginTop: 16,
    marginLeft: 25,
    fontSize: 18,
    lineHeight: 28,
    textAlign: "center",
    maxWidth: 340,
  },
  card: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 16,
    marginVertical: 10,
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 2,
  },
  cardIcon: {
    width: 52,
    height: 52,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  cardText: { flex: 1 },
  cardTitle: { fontWeight: "700", fontSize: 16 },
  cardSubtitle: { marginTop: 2, fontSize: 13 },
  ctaWrap: { width: "100%", marginTop: 18, alignItems: "center" },
  primaryButton: {
    width: "100%",
    borderRadius: 48,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryButtonText: { color: "#fff", fontSize: 18, fontWeight: "700" },
  linkWrap: { marginTop: 12 },
  linkText: { fontSize: 18 },
  linkTextBold: { fontWeight: "700", marginTop: 15 },
  footer: { marginTop: 10, fontSize: 12 },
  titleBlock: {
    width: "100%",
    alignItems: "center",
    marginBottom: 8,
    marginTop: 30,
  },
  titleTop: {
    fontSize: 40,
    fontWeight: "800",
    textAlign: "center",
  },
  titleMain: {
    fontSize: 40,
    fontWeight: "800",
    lineHeight: 50,
    textAlign: "center",
    marginTop: 4,
  },
});
