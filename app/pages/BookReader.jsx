import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Modal,
  SafeAreaView,
} from "react-native";
import { colors } from "../_theme/colors";

export default function BookReader({ book, onBack }) {
  const [fontSize, setFontSize] = useState(16);
  const [currentChapter, setCurrentChapter] = useState(1);
  const [toc, setToc] = useState(false);
  const [tools, setTools] = useState(false);
  const [bookmarks, setBookmarks] = useState(false);

  const chapters = [
    { id: 1, name: "Chapter 1 – Introduction" },
    { id: 2, name: "Chapter 2 – Basics" },
    { id: 3, name: "Chapter 3 – Percentages, Profit & Loss" },
    { id: 4, name: "Chapter 4 – Advanced Topics" },
  ];

  if (!book) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>Book Not Found</Text>
      </View>
    );
  }

  const currentChapterData = chapters.find((c) => c.id === currentChapter);

  return (
    <SafeAreaView style={styles.container}>
      {/* TOP BAR */}
      <View style={styles.topBar}>
        <View style={styles.topLeft}>
          <TouchableOpacity onPress={onBack} style={styles.backBtn}>
            <Text style={styles.backIcon}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.topTitle} numberOfLines={1}>
            {book.title}
          </Text>
        </View>
        <TouchableOpacity onPress={() => setTools(true)} style={styles.toolsBtn}>
          <Text style={styles.toolsIcon}>⋯</Text>
        </TouchableOpacity>
      </View>

      {/* CHAPTER SELECTOR */}
      <View style={styles.chapterBar}>
        <TouchableOpacity onPress={() => setToc(true)} style={styles.tocBtn}>
          <Text style={styles.tocText}>📑 {currentChapterData?.name}</Text>
        </TouchableOpacity>
      </View>

      {/* READER CONTENT */}
      <ScrollView style={styles.reader} showsVerticalScrollIndicator={false}>
        <View style={styles.readerContent}>
          <Text style={styles.categoryTag}>{book.category}</Text>
          <Text style={[styles.readerTitle, { fontSize: fontSize + 8 }]}>
            {book.title}
          </Text>
          <Text style={styles.sectionTitle}>3.4 Successive Percentage Changes</Text>

          <View style={[styles.readerText, { fontSize }]}>
            <Text style={styles.paragraph}>
              When a quantity is changed by x% and then by y%, the net change is given by the formula:
            </Text>

            <View style={styles.formulaBox}>
              <Text style={styles.formula}>Net change = x + y + (xy / 100)</Text>
            </View>

            <Text style={styles.paragraph}>
              This identity is one of the most reliably tested patterns across SSC CGL, IBPS PO, and UPSC CSAT. The sign of x and y follows the direction of change — positive for an increase, negative for a decrease.
            </Text>

            <Text style={styles.exampleTitle}>Example 3.4.1</Text>

            <Text style={styles.paragraph}>
              The price of a commodity is increased by 20% and then reduced by 25%. Find the net change in price.
            </Text>

            <Text style={styles.paragraph}>
              <Text style={styles.bold}>Solution:</Text> Applying the identity with x = 20 and y = −25:
            </Text>

            <View style={styles.solutionBox}>
              <Text style={styles.solution}>
                Net = 20 + (−25) + (20 × −25 / 100) = −5 − 5 = −10%
              </Text>
            </View>

            <Text style={[styles.paragraph, { marginTop: 20 }]}>
              The final price is therefore 10% lower than the original.
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* TABLE OF CONTENTS MODAL */}
      <Modal visible={toc} animationType="slide" transparent>
        <View style={styles.overlay}>
          <View style={styles.tocPanel}>
            <View style={styles.tocHeader}>
              <Text style={styles.tocTitle}>Table of Contents</Text>
              <TouchableOpacity onPress={() => setToc(false)}>
                <Text style={styles.closeBtn}>✕</Text>
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.tocList}>
              {chapters.map((ch) => (
                <TouchableOpacity
                  key={ch.id}
                  style={[
                    styles.tocItem,
                    currentChapter === ch.id && styles.tocItemActive,
                  ]}
                  onPress={() => {
                    setCurrentChapter(ch.id);
                    setToc(false);
                  }}
                >
                  <Text
                    style={[
                      styles.tocItemText,
                      currentChapter === ch.id && styles.tocItemTextActive,
                    ]}
                  >
                    {ch.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* TOOLS MODAL */}
      <Modal visible={tools} animationType="slide" transparent>
        <View style={styles.overlay}>
          <View style={styles.toolsPanel}>
            <View style={styles.toolsHeader}>
              <Text style={styles.toolsTitle}>Reading Tools</Text>
              <TouchableOpacity onPress={() => setTools(false)}>
                <Text style={styles.closeBtn}>✕</Text>
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.toolsList}>
              {/* Font Size Control */}
              <View style={styles.toolGroup}>
                <Text style={styles.toolLabel}>Font Size</Text>
                <View style={styles.sizeControl}>
                  <TouchableOpacity
                    onPress={() => setFontSize(Math.max(12, fontSize - 2))}
                    style={styles.sizeBtn}
                  >
                    <Text style={styles.sizeBtnText}>A−</Text>
                  </TouchableOpacity>
                  <View style={styles.sizeDisplay}>
                    <Text style={styles.sizeValue}>{fontSize}px</Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => setFontSize(Math.min(24, fontSize + 2))}
                    style={styles.sizeBtn}
                  >
                    <Text style={styles.sizeBtnText}>A+</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Bookmarks */}
              <View style={styles.toolGroup}>
                <TouchableOpacity
                  style={styles.bookmarkBtn}
                  onPress={() => setBookmarks(!bookmarks)}
                >
                  <Text style={styles.bookmarkBtnText}>
                    {bookmarks ? "🔖" : "🔖"} {bookmarks ? "Bookmarked" : "Bookmark Page"}
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Reading Progress */}
              <View style={styles.toolGroup}>
                <Text style={styles.toolLabel}>Reading Progress</Text>
                <View style={styles.progressBar}>
                  <View
                    style={[styles.progressFill, { width: `${book.progress || 0}%` }]}
                  />
                </View>
                <Text style={styles.progressText}>{book.progress || 0}% Complete</Text>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.cream100,
  },
  error: {
    fontSize: 18,
    color: colors.forest700,
    textAlign: "center",
    marginTop: 40,
  },
  topBar: {
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray200,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  topLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 12,
  },
  backBtn: {
    paddingRight: 8,
  },
  backIcon: {
    fontSize: 16,
    color: colors.forest500,
    fontWeight: "600",
  },
  topTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.forest700,
    flex: 1,
  },
  toolsBtn: {
    padding: 8,
  },
  toolsIcon: {
    fontSize: 20,
    color: colors.forest700,
  },
  chapterBar: {
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray200,
  },
  tocBtn: {
    backgroundColor: colors.forest50,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  tocText: {
    fontSize: 13,
    color: colors.forest500,
    fontWeight: "600",
  },
  reader: {
    flex: 1,
    backgroundColor: colors.cream100,
  },
  readerContent: {
    backgroundColor: colors.white,
    marginHorizontal: 16,
    marginVertical: 16,
    borderRadius: 12,
    padding: 20,
    shadowColor: colors.forest500,
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  categoryTag: {
    fontSize: 12,
    color: colors.gray400,
    textAlign: "center",
    marginBottom: 12,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  readerTitle: {
    fontSize: 28,
    fontWeight: "900",
    color: colors.forest700,
    textAlign: "center",
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 14,
    color: colors.gray400,
    textAlign: "center",
    marginBottom: 24,
  },
  readerText: {
    color: colors.forest700,
    lineHeight: 28,
  },
  paragraph: {
    marginBottom: 16,
    color: colors.forest700,
    lineHeight: 24,
  },
  bold: {
    fontWeight: "700",
  },
  formulaBox: {
    backgroundColor: colors.forest50,
    borderLeftWidth: 4,
    borderLeftColor: colors.forest400,
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
  },
  formula: {
    fontSize: 14,
    fontFamily: "monospace",
    textAlign: "center",
    color: colors.forest700,
    fontWeight: "600",
  },
  exampleTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.forest700,
    marginTop: 20,
    marginBottom: 12,
  },
  solutionBox: {
    backgroundColor: "#FEF3C7",
    borderLeftWidth: 4,
    borderLeftColor: "#FBBF24",
    padding: 12,
    borderRadius: 8,
  },
  solution: {
    fontSize: 13,
    fontFamily: "monospace",
    color: colors.forest700,
    fontWeight: "600",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  tocPanel: {
    flex: 1,
    backgroundColor: colors.white,
    marginTop: 60,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  tocHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray200,
  },
  tocTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: colors.forest700,
  },
  closeBtn: {
    fontSize: 24,
    color: colors.forest700,
  },
  tocList: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  tocItem: {
    paddingHorizontal: 12,
    paddingVertical: 14,
    borderRadius: 8,
    marginBottom: 8,
  },
  tocItemActive: {
    backgroundColor: colors.forest50,
  },
  tocItemText: {
    fontSize: 14,
    color: colors.forest700,
  },
  tocItemTextActive: {
    fontWeight: "700",
    color: colors.forest500,
  },
  toolsPanel: {
    flex: 1,
    backgroundColor: colors.white,
    marginTop: 60,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  toolsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray200,
  },
  toolsTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: colors.forest700,
  },
  toolsList: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  toolGroup: {
    marginBottom: 24,
  },
  toolLabel: {
    fontSize: 12,
    color: colors.gray400,
    textTransform: "uppercase",
    fontWeight: "600",
    marginBottom: 10,
    letterSpacing: 1,
  },
  sizeControl: {
    flexDirection: "row",
    gap: 8,
  },
  sizeBtn: {
    borderWidth: 1,
    borderColor: colors.gray200,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  sizeBtnText: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.forest500,
  },
  sizeDisplay: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.gray200,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
  },
  sizeValue: {
    fontSize: 13,
    color: colors.forest700,
    fontWeight: "600",
  },
  bookmarkBtn: {
    backgroundColor: colors.forest50,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  bookmarkBtnText: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.forest500,
  },
  progressBar: {
    height: 8,
    backgroundColor: colors.cream300,
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: colors.forest400,
  },
  progressText: {
    fontSize: 12,
    color: colors.forest500,
    fontWeight: "600",
    marginTop: 8,
  },
});
