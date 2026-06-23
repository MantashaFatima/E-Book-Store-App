import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  useState,
} from "react-native";
import { colors } from "../_theme/colors";

export default function Hero({ onExplore, onSearch }) {
  const [query, setQuery] = React.useState("");

  return (
    <View style={styles.container}>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>📚 India's #1 Study Platform</Text>
      </View>
      <Text style={styles.heading}>
        Crack Any Exam{"\n"}
        <Text style={styles.highlight}>with the Right Books</Text>
      </Text>
      <Text style={styles.subtext}>
        50,000+ students trust StudyBooks for UPSC, SSC, Banking & more
      </Text>

      {/* Search */}
      <View style={styles.searchRow}>
        <View style={styles.searchBox}>
          <Text>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search books, exams, authors..."
            placeholderTextColor={colors.forest300}
            value={query}
            onChangeText={setQuery}
          />
        </View>
        <TouchableOpacity
          style={styles.searchBtn}
          onPress={() => onSearch && onSearch(query)}
        >
          <Text style={styles.searchBtnText}>Search</Text>
        </TouchableOpacity>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        {[
          { num: "10K+", label: "Books" },
          { num: "50K+", label: "Students" },
          { num: "4.9★", label: "Rating" },
        ].map((s) => (
          <View key={s.label} style={styles.statItem}>
            <Text style={styles.statNum}>{s.num}</Text>
            <Text style={styles.statLabel}>{s.label}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity
        style={styles.exploreBtn}
        onPress={() => onExplore && onExplore()}
      >
        <Text style={styles.exploreBtnText}>Explore All Books →</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.forest500,
    padding: 24,
    paddingTop: 32,
    paddingBottom: 36,
  },
  badge: {
    backgroundColor: "rgba(255,255,255,0.15)",
    alignSelf: "flex-start",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
    marginBottom: 14,
  },
  badgeText: { color: colors.cream100, fontSize: 12, fontWeight: "600" },
  heading: {
    fontSize: 26,
    fontWeight: "900",
    color: colors.white,
    lineHeight: 34,
    marginBottom: 10,
  },
  highlight: { color: colors.forest200 },
  subtext: {
    color: "rgba(255,255,255,0.75)",
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 20,
  },
  searchRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 20,
  },
  searchBox: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: colors.forest700,
  },
  searchBtn: {
    backgroundColor: colors.forest300,
    borderRadius: 10,
    paddingHorizontal: 16,
    justifyContent: "center",
  },
  searchBtnText: { color: colors.white, fontWeight: "700", fontSize: 13 },
  statsRow: {
    flexDirection: "row",
    gap: 24,
    marginBottom: 20,
  },
  statItem: { alignItems: "center" },
  statNum: {
    color: colors.white,
    fontSize: 18,
    fontWeight: "800",
  },
  statLabel: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 11,
    marginTop: 2,
  },
  exploreBtn: {
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: "center",
  },
  exploreBtnText: {
    color: colors.forest500,
    fontWeight: "800",
    fontSize: 15,
  },
});