import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { colors } from "../_theme/colors";

export default function Footer({ onNavigate }) {
  return (
    <View style={styles.footer}>
      <Text style={styles.logo}>📚 StudyBooks</Text>
      <Text style={styles.tagline}>
        India's trusted e-book platform for competitive exam preparation
      </Text>
      <View style={styles.links}>
        {["Home", "Books", "Library"].map((item) => (
          <TouchableOpacity
            key={item}
            onPress={() => onNavigate && onNavigate(item.toLowerCase())}
          >
            <Text style={styles.link}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text style={styles.copy}>© 2025 StudyBooks. All rights reserved.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    backgroundColor: colors.forest800,
    padding: 24,
    alignItems: "center",
    marginTop: 10,
  },
  logo: { color: colors.white, fontSize: 18, fontWeight: "800", marginBottom: 8 },
  tagline: {
    color: "rgba(255,255,255,0.6)",
    fontSize: 12,
    textAlign: "center",
    lineHeight: 18,
    marginBottom: 16,
  },
  links: { flexDirection: "row", gap: 20, marginBottom: 14 },
  link: { color: colors.forest200, fontSize: 13, fontWeight: "600" },
  copy: { color: "rgba(255,255,255,0.4)", fontSize: 11 },
});