import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from "react-native";
import BookCard from "../components/BookCard";
import FilterSidebar from "../components/FilterSidebar";
import { books } from "../_data/books";
import { colors } from "../_theme/colors";

const ITEMS_PER_PAGE = 4;

export default function BookListing({ onBookPress, initialFilters = {} }) {
  const [search, setSearch] = useState(initialFilters.search || "");
  const [viewType, setViewType] = useState("grid");
  const [filterVisible, setFilterVisible] = useState(false);
  const [filters, setFilters] = useState({
    category: initialFilters.category || "All",
    sort: "default",
  });
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let result = [...books];
    if (search) {
      result = result.filter(
        (b) =>
          b.title.toLowerCase().includes(search.toLowerCase()) ||
          b.author.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (filters.category !== "All") {
      result = result.filter((b) => b.category === filters.category);
    }
    if (filters.sort === "price_asc") result.sort((a, b) => a.price - b.price);
    if (filters.sort === "price_desc") result.sort((a, b) => b.price - a.price);
    if (filters.sort === "rating") result.sort((a, b) => b.rating - a.rating);
    return result;
  }, [search, filters]);

  const paginated = filtered.slice(0, page * ITEMS_PER_PAGE);

  return (
    <View style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <View style={styles.searchBox}>
          <Text>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search books..."
            value={search}
            onChangeText={setSearch}
            placeholderTextColor={colors.gray400}
          />
        </View>
        <TouchableOpacity
          style={styles.filterBtn}
          onPress={() => setFilterVisible(true)}
        >
          <Text style={styles.filterBtnText}>⚙️ Filter</Text>
        </TouchableOpacity>
      </View>

      {/* View Toggle + Count */}
      <View style={styles.infoBar}>
        <Text style={styles.countText}>{filtered.length} Books Found</Text>
        <View style={styles.toggleRow}>
          <TouchableOpacity
            style={[styles.toggleBtn, viewType === "grid" && styles.toggleActive]}
            onPress={() => setViewType("grid")}
          >
            <Text style={styles.toggleIcon}>⊞</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleBtn, viewType === "list" && styles.toggleActive]}
            onPress={() => setViewType("list")}
          >
            <Text style={styles.toggleIcon}>☰</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Books */}
      <FlatList
        key={viewType}
        data={paginated}
        keyExtractor={(item) => item.id}
        numColumns={viewType === "grid" ? 2 : 1}
        columnWrapperStyle={viewType === "grid" ? styles.gridRow : null}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <BookCard
            book={item}
            viewType={viewType}
            onPress={() => onBookPress(item)}
          />
        )}
        ListFooterComponent={
          paginated.length < filtered.length ? (
            <TouchableOpacity
              style={styles.loadMore}
              onPress={() => setPage((p) => p + 1)}
            >
              <Text style={styles.loadMoreText}>Load More</Text>
            </TouchableOpacity>
          ) : null
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>📭 No books found</Text>
          </View>
        }
      />

      <FilterSidebar
        visible={filterVisible}
        onClose={() => setFilterVisible(false)}
        onApply={(f) => {
          setFilters(f);
          setPage(1);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.cream100 },
  topBar: {
    flexDirection: "row",
    gap: 10,
    padding: 12,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.cream300,
  },
  searchBox: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.cream100,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 8,
  },
  searchInput: { flex: 1, fontSize: 13, color: colors.forest700 },
  filterBtn: {
    backgroundColor: colors.forest500,
    borderRadius: 10,
    paddingHorizontal: 14,
    justifyContent: "center",
  },
  filterBtnText: { color: colors.white, fontWeight: "700", fontSize: 13 },
  infoBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  countText: { fontSize: 13, color: colors.gray600, fontWeight: "600" },
  toggleRow: { flexDirection: "row", gap: 4 },
  toggleBtn: {
    padding: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.cream300,
  },
  toggleActive: { backgroundColor: colors.forest500, borderColor: colors.forest500 },
  toggleIcon: { fontSize: 16 },
  listContent: { padding: 12 },
  gridRow: { justifyContent: "space-between" },
  loadMore: {
    backgroundColor: colors.forest500,
    margin: 16,
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: "center",
  },
  loadMoreText: { color: colors.white, fontWeight: "700", fontSize: 14 },
  empty: { alignItems: "center", paddingVertical: 60 },
  emptyText: { fontSize: 16, color: colors.gray400 },
});