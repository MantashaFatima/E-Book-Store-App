import React from "react";
import { TouchableOpacity, Text, StyleSheet, View } from "react-native";
import { colors } from "../_theme/colors";

export default function CategoryCard({ item, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Text style={styles.icon}>{item.icon}</Text>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.count}>{item.count} Books</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 100,
    backgroundColor: colors.white,
    borderRadius: 14,
    padding: 14,
    alignItems: "center",
    marginRight: 10,
    shadowColor: colors.forest500,
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: colors.cream300,
  },
  icon: { fontSize: 28, marginBottom: 6 },
  name: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.forest500,
    textAlign: "center",
  },
  count: {
    fontSize: 10,
    color: colors.gray400,
    marginTop: 2,
  },
});