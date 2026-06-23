import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from "react-native";
import { books } from "../_data/books";
import { colors } from "../_theme/colors";

const myBooks = books.filter((b) => b.purchased);

export default function Library() {
  const [search, setSearch] = useState("");

  const filtered = myBooks.filter((b) =>
    b.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.heading}>My Library</Text>
        <Text style={styles.subtext}>{myBooks.length} Books Purchased</Text>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        {[
          { num: myBooks.length, label: "Books" },
          { num: "1", label: "Completed" },
          { num: "247", label: "Pages Read" },
        ].map((s) => (
          <View key={s.label} style={styles.statCard}>
            <Text style={styles.statNum}>{s.num}</Text>
            <Text style={styles.statLabel}>{s.label}</Text>
          </View>
        ))}
      </View>

      {/* Search */}
      <View style={styles.searchBox}>
        <Text>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search library..."
          placeholderTextColor={colors.gray400}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Books */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Continue Reading</Text>
        {filtered.map((book) => (
          <View key={book.id} style={styles.bookCard}>
            <View style={styles.bookTop}>
              <View style={styles.coverBox}>
                <Text style={styles.coverEmoji}>{book.cover}</Text>
              </View>
              <View style={styles.bookInfo}>
                <Text style={styles.bookTitle}>{book.title}</Text>
                <Text style={styles.bookAuthor}>{book.author}</Text>
                <Text style={styles.progressText}>
                  {book.progress}% complete
                </Text>
              </View>
            </View>
            <View style={styles.progressWrap}>
              <View style={styles.progressTrack}>
                <View
                  style={[
                    styles.progressFill,
                    { width: `${book.progress}%` },
                  ]}
                />
              </View>
            </View>
            <View style={styles.btnRow}>
              <TouchableOpacity style={styles.readBtn}>
                <Text style={styles.readBtnText}>▶ Continue Reading</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.downloadBtn}>
                <Text style={styles.downloadBtnText}>⬇ Download</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
        {filtered.length === 0 && (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>📭 No books found</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.cream100 },
  header: {
    backgroundColor: colors.forest500,
    padding: 20,
    paddingTop: 28,
    paddingBottom: 28,
  },
  heading: { fontSize: 24, fontWeight: "900", color: colors.white },
  subtext: { color: "rgba(255,255,255,0.75)", fontSize: 13, marginTop: 4 },
  statsRow: {
    flexDirection: "row",
    gap: 12,
    padding: 16,
    marginTop: -1,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 14,
    padding: 14,
    alignItems: "center",
    shadowColor: colors.forest500,
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  statNum: { fontSize: 22, fontWeight: "900", color: colors.forest500 },
  statLabel: { fontSize: 11, color: colors.gray400, marginTop: 2 },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    marginHorizontal: 16,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 8,
    marginBottom: 16,
    shadowColor: colors.forest500,
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  searchInput: { flex: 1, fontSize: 13, color: colors.forest700 },
  section: { paddingHorizontal: 16, paddingBottom: 30 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: colors.forest700,
    marginBottom: 12,
  },
  bookCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 14,
    marginBottom: 14,
    shadowColor: colors.forest500,
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  bookTop: { flexDirection: "row", gap: 12, marginBottom: 12 },
  coverBox: {
    width: 64,
    height: 76,
    backgroundColor: colors.forest50,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  coverEmoji: { fontSize: 34 },
  bookInfo: { flex: 1 },
  bookTitle: { fontSize: 14, fontWeight: "700", color: colors.forest700, lineHeight: 20 },
  bookAuthor: { fontSize: 12, color: colors.gray400, marginTop: 2 },
  progressText: { fontSize: 12, color: colors.forest400, fontWeight: "700", marginTop: 6 },
  progressWrap: { marginBottom: 12 },
  progressTrack: {
    height: 6,
    backgroundColor: colors.cream300,
    borderRadius: 10,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: colors.forest400,
    borderRadius: 10,
  },
  btnRow: { flexDirection: "row", gap: 10 },
  readBtn: {
    flex: 1,
    backgroundColor: colors.forest500,
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
  },
  readBtnText: { color: colors.white, fontWeight: "700", fontSize: 13 },
  downloadBtn: {
    borderWidth: 2,
    borderColor: colors.forest300,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignItems: "center",
  },
  downloadBtnText: { color: colors.forest500, fontWeight: "700", fontSize: 13 },
  empty: { alignItems: "center", paddingVertical: 40 },
  emptyText: { fontSize: 15, color: colors.gray400 },
});