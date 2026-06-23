import React, { useState } from "react";
import {
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Modal,
} from "react-native";
import { colors } from "../_theme/colors";

export default function Checkout({ book, onBack, onSuccess }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    coupon: "",
  });
  const [payMethod, setPayMethod] = useState("upi");
  const [successModal, setSuccessModal] = useState(false);

  const discount = book
    ? Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100)
    : 0;

  const handleBuy = () => {
    setSuccessModal(true);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <TouchableOpacity style={styles.backBtn} onPress={onBack}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      <Text style={styles.heading}>Checkout</Text>

      {/* Order Summary */}
      {book && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>📦 Order Summary</Text>
          <View style={styles.bookRow}>
            <Text style={styles.bookEmoji}>{book.cover}</Text>
            <View style={styles.bookInfo}>
              <Text style={styles.bookTitle} numberOfLines={2}>{book.title}</Text>
              <Text style={styles.bookAuthor}>{book.author}</Text>
            </View>
          </View>
          <View style={styles.divider} />
          <View style={styles.priceRow}>
            <Text style={styles.label}>Original Price</Text>
            <Text style={styles.strikePrice}>₹{book.originalPrice}</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.label}>Discount ({discount}%)</Text>
            <Text style={styles.discountAmt}>
              -₹{book.originalPrice - book.price}
            </Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.priceRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalPrice}>₹{book.price}</Text>
          </View>
        </View>
      )}

      {/* Billing Info */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>👤 Billing Information</Text>
        {[
          { key: "name", label: "Full Name", placeholder: "Your full name" },
          { key: "email", label: "Email", placeholder: "you@example.com" },
          { key: "phone", label: "Phone", placeholder: "10-digit mobile number" },
        ].map((field) => (
          <View key={field.key} style={styles.inputGroup}>
            <Text style={styles.inputLabel}>{field.label}</Text>
            <TextInput
              style={styles.input}
              placeholder={field.placeholder}
              placeholderTextColor={colors.gray400}
              value={form[field.key]}
              onChangeText={(v) => setForm({ ...form, [field.key]: v })}
            />
          </View>
        ))}
      </View>

      {/* Coupon */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>🏷️ Coupon Code</Text>
        <View style={styles.couponRow}>
          <TextInput
            style={[styles.input, { flex: 1 }]}
            placeholder="Enter coupon code"
            placeholderTextColor={colors.gray400}
            value={form.coupon}
            onChangeText={(v) => setForm({ ...form, coupon: v })}
          />
          <TouchableOpacity style={styles.couponBtn}>
            <Text style={styles.couponBtnText}>Apply</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Payment Method */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>💳 Payment Method</Text>
        {[
          { id: "upi", label: "UPI / Google Pay / PhonePe", icon: "📱" },
          { id: "card", label: "Credit / Debit Card", icon: "💳" },
          { id: "netbanking", label: "Net Banking", icon: "🏦" },
        ].map((method) => (
          <TouchableOpacity
            key={method.id}
            style={[
              styles.methodRow,
              payMethod === method.id && styles.methodActive,
            ]}
            onPress={() => setPayMethod(method.id)}
          >
            <Text style={styles.methodIcon}>{method.icon}</Text>
            <Text style={styles.methodLabel}>{method.label}</Text>
            <View
              style={[
                styles.radio,
                payMethod === method.id && styles.radioActive,
              ]}
            >
              {payMethod === method.id && <View style={styles.radioDot} />}
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Buy Button */}
      <TouchableOpacity style={styles.buyBtn} onPress={handleBuy}>
        <Text style={styles.buyBtnText}>
          🔒 Complete Purchase — ₹{book?.price}
        </Text>
      </TouchableOpacity>

      {/* Success Modal */}
      <Modal visible={successModal} transparent animationType="fade">
        <View style={styles.successOverlay}>
          <View style={styles.successCard}>
            <Text style={styles.successEmoji}>🎉</Text>
            <Text style={styles.successTitle}>Purchase Successful!</Text>
            <Text style={styles.successText}>
              "{book?.title}" has been added to your library.
            </Text>
            <TouchableOpacity
              style={styles.successBtn}
              onPress={() => {
                setSuccessModal(false);
                onSuccess && onSuccess();
              }}
            >
              <Text style={styles.successBtnText}>Go to My Library</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.cream100 },
  backBtn: { padding: 16, paddingBottom: 4 },
  backText: { color: colors.forest500, fontSize: 15, fontWeight: "700" },
  heading: {
    fontSize: 22,
    fontWeight: "900",
    color: colors.forest700,
    paddingHorizontal: 16,
    marginBottom: 14,
  },
  card: {
    backgroundColor: colors.white,
    marginHorizontal: 16,
    marginBottom: 14,
    borderRadius: 16,
    padding: 16,
    shadowColor: colors.forest500,
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: colors.forest700,
    marginBottom: 12,
  },
  bookRow: { flexDirection: "row", gap: 12, alignItems: "center" },
  bookEmoji: { fontSize: 40 },
  bookInfo: { flex: 1 },
  bookTitle: { fontSize: 13, fontWeight: "700", color: colors.forest700, lineHeight: 18 },
  bookAuthor: { fontSize: 12, color: colors.gray400, marginTop: 2 },
  divider: { height: 1, backgroundColor: colors.cream300, marginVertical: 10 },
  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  label: { fontSize: 13, color: colors.gray600 },
  strikePrice: { fontSize: 13, color: colors.gray400, textDecorationLine: "line-through" },
  discountAmt: { fontSize: 13, color: colors.forest400, fontWeight: "700" },
  totalLabel: { fontSize: 15, fontWeight: "800", color: colors.forest700 },
  totalPrice: { fontSize: 18, fontWeight: "900", color: colors.forest500 },
  inputGroup: { marginBottom: 12 },
  inputLabel: { fontSize: 12, color: colors.gray600, fontWeight: "600", marginBottom: 5 },
  input: {
    borderWidth: 1,
    borderColor: colors.cream300,
    borderRadius: 10,
    padding: 12,
    fontSize: 14,
    color: colors.forest700,
    backgroundColor: colors.cream100,
  },
  couponRow: { flexDirection: "row", gap: 10 },
  couponBtn: {
    backgroundColor: colors.forest500,
    borderRadius: 10,
    paddingHorizontal: 16,
    justifyContent: "center",
  },
  couponBtnText: { color: colors.white, fontWeight: "700" },
  methodRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
    borderRadius: 10,
    paddingHorizontal: 8,
    marginBottom: 4,
  },
  methodActive: { backgroundColor: colors.forest50 },
  methodIcon: { fontSize: 20 },
  methodLabel: { flex: 1, fontSize: 14, color: colors.forest700 },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.forest300,
    justifyContent: "center",
    alignItems: "center",
  },
  radioActive: { borderColor: colors.forest500 },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.forest500 },
  buyBtn: {
    backgroundColor: colors.forest500,
    margin: 16,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: "center",
    marginBottom: 30,
  },
  buyBtnText: { color: colors.white, fontWeight: "800", fontSize: 16 },
  successOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  successCard: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 28,
    alignItems: "center",
    width: "100%",
  },
  successEmoji: { fontSize: 56, marginBottom: 12 },
  successTitle: { fontSize: 22, fontWeight: "900", color: colors.forest700, marginBottom: 8 },
  successText: {
    fontSize: 14,
    color: colors.gray600,
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 20,
  },
  successBtn: {
    backgroundColor: colors.forest500,
    borderRadius: 12,
    paddingVertical: 13,
    paddingHorizontal: 28,
  },
  successBtnText: { color: colors.white, fontWeight: "800", fontSize: 15 },
});