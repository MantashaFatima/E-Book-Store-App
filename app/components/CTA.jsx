import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { colors } from "../_theme/colors";

export default function CTA({ onPress }) {
  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>🎓</Text>
      <Text style={styles.heading}>
        Start Your Exam Journey Today
      </Text>
      <Text style={styles.subtext}>
        Join 50,000+ students who cracked their dream exam with StudyBooks
      </Text>
      <View style={styles.btnRow}>
        <TouchableOpacity style={styles.primaryBtn} onPress={onPress}>
          <Text style={styles.primaryBtnText}>Browse All Books</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondaryBtn}>
          <Text style={styles.secondaryBtnText}>Free Sample</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.forest500,
    margin: 16,
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
  },
  emoji: { fontSize: 40, marginBottom: 12 },
  heading: {
    fontSize: 20,
    fontWeight: "900",
    color: colors.white,
    textAlign: "center",
    marginBottom: 10,
    lineHeight: 28,
  },
  subtext: {
    color: "rgba(255,255,255,0.75)",
    fontSize: 13,
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 20,
  },
  btnRow: { flexDirection: "row", gap: 10 },
  primaryBtn: {
    backgroundColor: colors.white,
    borderRadius: 10,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  primaryBtnText: {
    color: colors.forest500,
    fontWeight: "800",
    fontSize: 13,
  },
  secondaryBtn: {
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.5)",
    borderRadius: 10,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  secondaryBtnText: {
    color: colors.white,
    fontWeight: "700",
    fontSize: 13,
  },
});