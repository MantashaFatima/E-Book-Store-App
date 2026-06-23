import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Modal,
  ScrollView,
} from "react-native";
import { colors } from "../_theme/colors";

export default function Navbar({ onSearch, currentPage, onNavigate }) {
  const [searchText, setSearchText] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSearch = (text) => {
    setSearchText(text);
    if (onSearch) onSearch(text);
  };

  const navLinks = [
    { label: "Home", page: "home" },
    { label: "Books", page: "listing" },
    { label: "My Library", page: "library" },
  ];

  return (
    <View style={styles.navbar}>
      {/* Logo */}
      <TouchableOpacity onPress={() => onNavigate && onNavigate("home")}>
        <Text style={styles.logo}>📚 StudyBooks</Text>
      </TouchableOpacity>

      {/* Search Bar */}
      <View style={styles.searchBox}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search books..."
          placeholderTextColor={colors.gray400}
          value={searchText}
          onChangeText={handleSearch}
        />
      </View>

      {/* Hamburger */}
      <TouchableOpacity onPress={() => setMenuOpen(true)}>
        <Text style={styles.menuIcon}>☰</Text>
      </TouchableOpacity>

      {/* Menu Drawer */}
      <Modal visible={menuOpen} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <TouchableOpacity
            style={styles.drawerOverlay}
            onPress={() => setMenuOpen(false)}
          />
          <View style={styles.menuCard}>
            <Text style={styles.menuTitle}>📚 StudyBooks</Text>
            {navLinks.map((link) => (
              <TouchableOpacity
                key={link.page}
                style={[
                  styles.menuItem,
                  currentPage === link.page && styles.menuItemActive,
                ]}
                onPress={() => {
                  onNavigate && onNavigate(link.page);
                  setMenuOpen(false);
                }}
              >
                <Text
                  style={[
                    styles.menuItemText,
                    currentPage === link.page && styles.menuItemTextActive,
                  ]}
                >
                  {link.label}
                </Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              style={styles.cartBtn}
              onPress={() => {
                onNavigate && onNavigate("checkout");
                setMenuOpen(false);
              }}
            >
              <Text style={styles.cartBtnText}>🛒 Cart</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  navbar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.forest500,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 10,
  },
  logo: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "800",
  },
  searchBox: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    gap: 6,
  },
  searchIcon: { fontSize: 14 },
  searchInput: {
    flex: 1,
    color: colors.white,
    fontSize: 13,
  },
  menuIcon: {
    color: colors.white,
    fontSize: 22,
    paddingLeft: 8,
  },
  modalOverlay: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  drawerOverlay: {
    flex: 1,
  },
  menuCard: {
    backgroundColor: colors.white,
    width: 280,
    height: "100%",
    paddingTop: 48,
    paddingHorizontal: 20,
    paddingBottom: 24,
    borderTopRightRadius: 18,
    borderBottomRightRadius: 18,
    elevation: 16,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 6 },
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: colors.forest500,
    marginBottom: 16,
  },
  menuItem: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginBottom: 4,
  },
  menuItemActive: {
    backgroundColor: colors.forest50,
  },
  menuItemText: {
    fontSize: 15,
    color: colors.gray600,
    fontWeight: "500",
  },
  menuItemTextActive: {
    color: colors.forest500,
    fontWeight: "700",
  },
  cartBtn: {
    backgroundColor: colors.forest500,
    borderRadius: 10,
    padding: 12,
    alignItems: "center",
    marginTop: 8,
  },
  cartBtnText: {
    color: colors.white,
    fontWeight: "700",
    fontSize: 14,
  },
});