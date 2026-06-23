import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { StyleSheet, StatusBar } from "react-native";
import Navbar from "../components/Navbar";
import Home from "../pages/Home";
import BookListing from "../pages/BookListing";
import BookDetail from "../pages/BookDetail";
import Checkout from "../pages/Checkout";
import Library from "../pages/Library";
import { colors } from "../_theme/colors";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedBook, setSelectedBook] = useState<any>(null);
  const [navFilters, setNavFilters] = useState<Record<string, any>>({});

  const navigate = (page: string, filters: Record<string, any> = {}) => {
    setNavFilters(filters);
    setCurrentPage(page);
  };

  const handleBookPress = (book: any) => {
    setSelectedBook(book);
    setCurrentPage("detail");
  };

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <Home onNavigate={navigate} onBookPress={handleBookPress} />;
      case "listing":
        return <BookListing onBookPress={handleBookPress} initialFilters={navFilters} />;
      case "detail":
        return (
          <BookDetail
            book={selectedBook}
            onBack={() => setCurrentPage("listing")}
            onBuy={(book: any) => {
              setSelectedBook(book);
              setCurrentPage("checkout");
            }}
            onBookPress={handleBookPress}
          />
        );
      case "checkout":
        return (
          <Checkout
            book={selectedBook}
            onBack={() => setCurrentPage("detail")}
            onSuccess={() => setCurrentPage("library")}
          />
        );
      case "library":
        return <Library />;
      default:
        return <Home onNavigate={navigate} onBookPress={handleBookPress} />;
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
      <StatusBar backgroundColor={colors.forest500} barStyle="light-content" />
      <Navbar currentPage={currentPage} onNavigate={navigate} onSearch={() => {}} />
      {renderPage()}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.cream100 },
});
