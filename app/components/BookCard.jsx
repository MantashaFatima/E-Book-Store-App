import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { colors } from "../_theme/colors";

export default function BookCard({ book, onPress, viewType = "grid" }) {
  const discount = Math.round(
    ((book.originalPrice - book.price) / book.originalPrice) * 100
  );

  if (viewType === "list") {
    return (
      <TouchableOpacity style={styles.listCard} onPress={onPress}>
        <View style={styles.listCover}>
          <Text style={styles.coverEmoji}>{book.cover}</Text>
        </View>
        <View style={styles.listInfo}>
          <View style={styles.tagRow}>
            <View style={styles.tag}>
              <Text style={styles.tagText}>{book.tag}</Text>
            </View>
            <Text style={styles.category}>{book.category}</Text>
          </View>
          <Text style={styles.title} numberOfLines={2}>{book.title}</Text>
          <Text style={styles.author}>{book.author}</Text>
          <View style={styles.ratingRow}>
            <Text style={styles.star}>⭐</Text>
            <Text style={styles.rating}>{book.rating}</Text>
            <Text style={styles.reviews}>({book.reviews})</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.price}>₹{book.price}</Text>
            <Text style={styles.original}>₹{book.originalPrice}</Text>
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>{discount}% off</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity style={styles.gridCard} onPress={onPress}>
      <View style={styles.gridCover}>
        <Text style={styles.coverEmojiGrid}>{book.cover}</Text>
        <View style={styles.tagAbsolute}>
          <Text style={styles.tagText}>{book.tag}</Text>
        </View>
      </View>
      <View style={styles.gridInfo}>
        <Text style={styles.category}>{book.category}</Text>
        <Text style={styles.title} numberOfLines={2}>{book.title}</Text>
        <Text style={styles.author} numberOfLines={1}>{book.author}</Text>
        <View style={styles.ratingRow}>
          <Text style={styles.star}>⭐</Text>
          <Text style={styles.rating}>{book.rating}</Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.price}>₹{book.price}</Text>
          <Text style={styles.original}>₹{book.originalPrice}</Text>
        </View>
        <TouchableOpacity style={styles.buyBtn} onPress={onPress}>
          <Text style={styles.buyBtnText}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  // Grid Card
  gridCard: {
    width: "48%",
    backgroundColor: colors.white,
    borderRadius: 14,
    marginBottom: 14,
    shadowColor: colors.forest500,
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.cream300,
  },
  gridCover: {
    backgroundColor: colors.forest50,
    height: 120,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  coverEmojiGrid: { fontSize: 52 },
  tagAbsolute: {
    position: "absolute",
    top: 8,
    left: 8,
    backgroundColor: colors.forest500,
    borderRadius: 6,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  gridInfo: { padding: 10 },

  // List Card
  listCard: {
    flexDirection: "row",
    backgroundColor: colors.white,
    borderRadius: 14,
    marginBottom: 12,
    padding: 12,
    shadowColor: colors.forest500,
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: colors.cream300,
  },
  listCover: {
    width: 80,
    height: 100,
    backgroundColor: colors.forest50,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  coverEmoji: { fontSize: 38 },
  listInfo: { flex: 1 },
  tagRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 4,
  },

  // Shared
  tag: {
    backgroundColor: colors.forest500,
    borderRadius: 5,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  tagText: { color: colors.white, fontSize: 10, fontWeight: "700" },
  category: { fontSize: 11, color: colors.forest300, fontWeight: "600" },
  title: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.forest700,
    marginBottom: 2,
    lineHeight: 18,
  },
  author: { fontSize: 11, color: colors.gray400, marginBottom: 4 },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    marginBottom: 4,
  },
  star: { fontSize: 11 },
  rating: { fontSize: 12, fontWeight: "700", color: colors.forest500 },
  reviews: { fontSize: 11, color: colors.gray400 },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 6,
  },
  price: { fontSize: 15, fontWeight: "800", color: colors.forest500 },
  original: {
    fontSize: 12,
    color: colors.gray400,
    textDecorationLine: "line-through",
  },
  discountBadge: {
    backgroundColor: colors.forest50,
    borderRadius: 5,
    paddingHorizontal: 5,
    paddingVertical: 2,
  },
  discountText: { fontSize: 10, color: colors.forest400, fontWeight: "700" },
  buyBtn: {
    backgroundColor: colors.forest500,
    borderRadius: 8,
    paddingVertical: 7,
    alignItems: "center",
    marginTop: 4,
  },
  buyBtnText: { color: colors.white, fontSize: 12, fontWeight: "700" },
});