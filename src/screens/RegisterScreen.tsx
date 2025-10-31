import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons, MaterialCommunityIcons, AntDesign } from "@expo/vector-icons";

export default function RegisterScreen() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const toggleTheme = () => setIsDarkMode(!isDarkMode);
  const [passwordVisible, setPasswordVisible] = useState(false);

  const theme = isDarkMode ? darkTheme : lightTheme;

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: theme.backgroundColor }]}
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

      <ScrollView contentContainerStyle={styles.container}>
        {/* Header */}
        <View style={styles.topBar}>
          <View style={styles.logoWrap}>
            <View
              style={[
                styles.logoIcon,
                { backgroundColor: theme.accentColor },
              ]}
            >
              <MaterialCommunityIcons
                name="shield-plus"
                size={20}
                color="#fff"
              />
            </View>
            <Text style={[styles.logoText, { color: theme.primaryText }]}>
              PharmaMate
            </Text>
          </View>

          {/* Moon/Sun toggle */}
          <TouchableOpacity onPress={toggleTheme}>
            <Ionicons
              name={isDarkMode ? "sunny" : "moon"}
              size={24}
              color={theme.primaryText}
            />
          </TouchableOpacity>
        </View>

        {/* Title */}
        <Text style={[styles.title, { color: theme.primaryText }]}>
          Create your account
        </Text>
        <Text style={[styles.subtitle, { color: theme.secondaryText }]}>
          Join us to streamline your pharmacy.
        </Text>

        {/* Input fields */}
        <View style={styles.inputContainer}>
          <Text style={[styles.label, { color: theme.primaryText }]}>
            Email address
          </Text>
          <View
            style={[
              styles.inputWrapper,
              { backgroundColor: theme.inputBg, borderColor: theme.inputBorder },
            ]}
          >
            <Ionicons
              name="mail-outline"
              size={18}
              color={theme.iconColor}
              style={{ marginRight: 8 }}
            />
            <TextInput
              placeholder="you@example.com"
              placeholderTextColor={theme.placeholder}
              style={[styles.input, { color: theme.primaryText }]}
            />
          </View>

          <Text style={[styles.label, { color: theme.primaryText }]}>
            Password
          </Text>
          <View
            style={[
              styles.inputWrapper,
              { backgroundColor: theme.inputBg, borderColor: theme.inputBorder },
            ]}
          >
            <Ionicons
              name="lock-closed-outline"
              size={18}
              color={theme.iconColor}
              style={{ marginRight: 8 }}
            />
            <TextInput
              placeholder="••••••••"
              placeholderTextColor={theme.placeholder}
              secureTextEntry={!passwordVisible}
              style={[styles.input, { color: theme.primaryText }]}
            />
            <TouchableOpacity
              onPress={() => setPasswordVisible(!passwordVisible)}
            >
              <Ionicons
                name={passwordVisible ? "eye" : "eye-off"}
                size={18}
                color={theme.iconColor}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Create account button */}
        <TouchableOpacity
          style={[styles.primaryButton, { backgroundColor: theme.accentColor }]}
        >
          <Text style={styles.primaryButtonText}>Create Account</Text>
        </TouchableOpacity>

        {/* OR divider */}
        <View style={styles.dividerWrap}>
          <View style={styles.divider} />
          <Text style={[styles.orText, { color: theme.secondaryText }]}>OR</Text>
          <View style={styles.divider} />
        </View>

        {/* Social buttons */}
        <TouchableOpacity
          style={[
            styles.socialButton,
            { borderColor: theme.inputBorder, backgroundColor: theme.cardBg },
          ]}
        >
          <AntDesign name="google" size={18} color={theme.primaryText} />
          <Text style={[styles.socialText, { color: theme.primaryText }]}>
            Continue with Google
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.socialButton,
            { borderColor: theme.inputBorder, backgroundColor: theme.cardBg },
          ]}
        >
          <Ionicons name="phone-portrait-outline" size={18} color={theme.primaryText} />
          <Text style={[styles.socialText, { color: theme.primaryText }]}>
            Continue with Mobile Number
          </Text>
        </TouchableOpacity>

        {/* Footer */}
        <Text style={[styles.footerText, { color: theme.secondaryText }]}>
          Already have an account?{" "}
          <Text style={[styles.loginLink, { color: theme.accentColor }]}>
            Log in
          </Text>
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

// 🌙 Theme definitions
const lightTheme = {
  backgroundColor: "#FFFFFF",
  primaryText: "#0F2669",
  secondaryText: "#4A5A78",
  accentColor: "#2E6BFF",
  cardBg: "#FFFFFF",
  inputBg: "#F8FAFF",
  inputBorder: "#E3E7EF",
  iconColor: "#7E8AAC",
  placeholder: "#9AA5B8",
};

const darkTheme = {
  backgroundColor: "#0B1225",
  primaryText: "#EAF0FF",
  secondaryText: "#A8B4D4",
  accentColor: "#4D8DFF",
  cardBg: "#1A2444",
  inputBg: "#141D3B",
  inputBorder: "#283463",
  iconColor: "#A8B4D4",
  placeholder: "#6D7CA6",
};

// 🌿 Styles
const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 36,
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
  title: { fontSize: 28, fontWeight: "800", marginBottom: 8, textAlign: "center" },
  subtitle: { fontSize: 16, textAlign: "center", marginBottom: 28 },
  inputContainer: { width: "100%", marginBottom: 20 },
  label: { fontSize: 14, fontWeight: "600", marginBottom: 6 },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 14,
    height: 50,
  },
  input: { flex: 1, fontSize: 16 },
  primaryButton: {
    borderRadius: 48,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 8,
  },
  primaryButtonText: { color: "#fff", fontSize: 18, fontWeight: "700" },
  dividerWrap: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 24,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: "#D9D9D9",
  },
  orText: { marginHorizontal: 10, fontWeight: "600" },
  socialButton: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 14,
    justifyContent: "center",
    marginBottom: 14,
  },
  socialText: { fontSize: 16, fontWeight: "600", marginLeft: 8 },
  footerText: { textAlign: "center", marginTop: 10, fontSize: 14 },
  loginLink: { fontWeight: "700" },
});
