import React from "react";
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import BookCard from "../components/BookCard";
import { books } from "../_data/books";
import { colors } from "../_theme/colors";

export default function BookDetail({ book, onBack, onBuy, onBookPress }) {
  const related = books.filter(
    (b) => b.category === book.category && b.id !== book.id
  );
  const discount = Math.round(
    ((book.originalPrice - book.price) / book.originalPrice) * 100
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Back */}
      <TouchableOpacity style={styles.backBtn} onPress={onBack}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      {/* Cover */}
      <View style={styles.coverSection}>
        <View style={styles.coverBox}>
          <Text style={styles.coverEmoji}>{book.cover}</Text>
        </View>
        <View style={styles.tagRow}>
          <View style={styles.tag}>
            <Text style={styles.tagText}>{book.tag}</Text>
          </View>
          <Text style={styles.category}>{book.category}</Text>
        </View>
        <Text style={styles.title}>{book.title}</Text>
        <Text style={styles.author}>by {book.author}</Text>
        <View style={styles.ratingRow}>
          <Text>⭐⭐⭐⭐⭐</Text>
          <Text style={styles.ratingText}>{book.rating}</Text>
          <Text style={styles.reviewText}>({book.reviews} reviews)</Text>
        </View>
      </View>

      {/* Price & Buy */}
      <View style={styles.priceCard}>
        <View style={styles.priceRow}>
          <Text style={styles.price}>₹{book.price}</Text>
          <Text style={styles.original}>₹{book.originalPrice}</Text>
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>{discount}% OFF</Text>
          </View>
        </View>
        <TouchableOpacity
          style={styles.buyBtn}
          onPress={() => onBuy(book)}
        >
          <Text style={styles.buyBtnText}>🛒 Buy Now — ₹{book.price}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.sampleBtn}>
          <Text style={styles.sampleBtnText}>📖 Read Free Sample</Text>
        </TouchableOpacity>
      </View>

      {/* Details */}
      <View style={styles.detailCard}>
        <Text style={styles.sectionTitle}>About This Book</Text>
        <Text style={styles.description}>{book.description}</Text>
        <View style={styles.metaGrid}>
          {[
            { label: "Pages", value: book.pages },
            { label: "Language", value: book.language },
            { label: "Category", value: book.category },
            { label: "Format", value: "PDF + ePub" },
          ].map((m) => (
            <View key={m.label} style={styles.metaItem}>
              <Text style={styles.metaLabel}>{m.label}</Text>
              <Text style={styles.metaValue}>{m.value}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Related Books */}
      {related.length > 0 && (
        <View style={styles.relatedSection}>
          <Text style={styles.sectionTitle}>Related Books</Text>
          {related.slice(0, 2).map((b) => (
            <BookCard
              key={b.id}
              book={b}
              viewType="list"
              onPress={() => onBookPress(b)}
            />
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.cream100 },
  backBtn: {
    padding: 16,
    paddingBottom: 8,
  },
  backText: { color: colors.forest500, fontSize: 15, fontWeight: "700" },
  coverSection: {
    backgroundColor: colors.white,
    padding: 20,
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: colors.cream300,
  },
  coverBox: {
    width: 130,
    height: 160,
    backgroundColor: colors.forest50,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    shadowColor: colors.forest500,
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
  },
  coverEmoji: { fontSize: 72 },
  tagRow: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    marginBottom: 8,
  },
  tag: {
    backgroundColor: colors.forest500,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  tagText: { color: colors.white, fontSize: 11, fontWeight: "700" },
  category: { color: colors.forest300, fontSize: 13, fontWeight: "600" },
  title: {
    fontSize: 20,
    fontWeight: "800",
    color: colors.forest700,
    textAlign: "center",
    marginBottom: 6,
    lineHeight: 28,
  },
  author: { fontSize: 14, color: colors.gray400, marginBottom: 10 },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  ratingText: { fontSize: 14, fontWeight: "700", color: colors.forest500 },
  reviewText: { fontSize: 12, color: colors.gray400 },
  priceCard: {
    backgroundColor: colors.white,
    margin: 16,
    borderRadius: 16,
    padding: 16,
    shadowColor: colors.forest500,
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 14,
  },
  price: { fontSize: 26, fontWeight: "900", color: colors.forest500 },
  original: {
    fontSize: 16,
    color: colors.gray400,
    textDecorationLine: "line-through",
  },
  discountBadge: {
    backgroundColor: colors.forest50,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  discountText: { color: colors.forest400, fontSize: 12, fontWeight: "700" },
  buyBtn: {
    backgroundColor: colors.forest500,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginBottom: 10,
  },
  buyBtnText: { color: colors.white, fontWeight: "800", fontSize: 15 },
  sampleBtn: {
    borderWidth: 2,
    borderColor: colors.forest300,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
  },
  sampleBtnText: { color: colors.forest500, fontWeight: "700", fontSize: 14 },
  detailCard: {
    backgroundColor: colors.white,
    marginHorizontal: 16,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: colors.forest700,
    marginBottom: 10,
  },
  description: {
    fontSize: 13,
    color: colors.gray600,
    lineHeight: 20,
    marginBottom: 16,
  },
  metaGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  metaItem: {
    width: "45%",
    backgroundColor: colors.cream100,
    borderRadius: 10,
    padding: 10,
  },
  metaLabel: { fontSize: 11, color: colors.gray400, marginBottom: 2 },
  metaValue: { fontSize: 13, fontWeight: "700", color: colors.forest600 },
  relatedSection: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
});