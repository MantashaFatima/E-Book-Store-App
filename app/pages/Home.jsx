import React from "react";
import { ScrollView, View, Text, StyleSheet } from "react-native";
import Hero from "../components/Hero";
import CategoryCard from "../components/CategoryCard";
import BookCard from "../components/BookCard";
import CTA from "../components/CTA";
import Footer from "../components/Footer";
import { books, categories } from "../_data/books";
import { colors } from "../_theme/colors";

export default function Home({ onNavigate, onBookPress }) {
  const featuredBooks = books.slice(0, 4);
  const bestSellers = books.filter((b) => b.tag === "Bestseller");

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <Hero
        onExplore={() => onNavigate("listing")}
        onSearch={(q) => onNavigate("listing", { search: q })}
      />

      {/* Categories */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Popular Categories</Text>
          <Text style={styles.seeAll} onPress={() => onNavigate("listing")}>
            See All
          </Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map((cat) => (
            <CategoryCard
              key={cat.id}
              item={cat}
              onPress={() => onNavigate("listing", { category: cat.name })}
            />
          ))}
        </ScrollView>
      </View>

      {/* Featured Books */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured E-Books</Text>
          <Text style={styles.seeAll} onPress={() => onNavigate("listing")}>
            See All
          </Text>
        </View>
        <View style={styles.gridRow}>
          {featuredBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              viewType="grid"
              onPress={() => onBookPress(book)}
            />
          ))}
        </View>
      </View>

      {/* Best Sellers */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Best Sellers</Text>
        </View>
        {bestSellers.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            viewType="list"
            onPress={() => onBookPress(book)}
          />
        ))}
      </View>

      <CTA onPress={() => onNavigate("listing")} />
      <Footer onNavigate={onNavigate} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.cream100 },
  contentContainer: { paddingBottom: 24 },
  section: { padding: 16 },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: colors.forest700,
  },
  seeAll: {
    fontSize: 13,
    color: colors.forest400,
    fontWeight: "600",
  },
  gridRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
});