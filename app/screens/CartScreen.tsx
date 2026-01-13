import { RootStackParmList } from "@/constants/RootStackParmList";
import ScreenName from "@/constants/ScreenName";
import { COLORS, RADIUS, SPACING } from "@/constants/theme";
import { CartContext } from "@/context/CartContext";
import { useTheme } from "@/context/ThemeContext";
import { useAuth } from "@/hooks/useAuth";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import React, { useContext } from "react";
import {
  Alert,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

/**
 * CART SCREEN
 * 
 * Shows items user has added to their cart.
 * Users can increase/decrease quantity, remove items, and see the total price.
 * From here, they can proceed to Checkout.
 */
export default function CartScreen() {
  const { cart, updateQty, removeItem } = useContext(CartContext); // Cart context to manage items
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParmList>>();
  const { user } = useAuth(); // User hook to check if logged in
  const { colors, isDark } = useTheme(); // Theme colors

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const delivery = 5;
  const total = subtotal + delivery;

  // If cart is empty, show this view
  if (cart.length === 0) {
    return (
      <SafeAreaView style={[styles.emptyContainer, { backgroundColor: colors.background }]}>
        <Ionicons name="cart-outline" size={80} color={colors.tabIconDefault} />
        <Text style={[styles.emptyTitle, { color: colors.text }]}>Your cart is empty</Text>
        <Text style={[styles.emptySubtitle, { color: colors.tabIconDefault }]}>
          Looks like you haven't added anything to your cart yet.
        </Text>
        <TouchableOpacity
          style={[styles.startShoppingBtn, { backgroundColor: colors.tint }]}
          onPress={() => navigation.navigate(ScreenName.HomeTab as any)}
        >
          <Text style={styles.startShoppingText}>Start Shopping</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]} edges={["top"]}>
      <FlatList
        data={cart}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: SPACING.md, paddingBottom: 100 }}
        renderItem={({ item }) => (
          // Individual Cart Item Card
          <View style={[styles.itemCard, { backgroundColor: colors.card }]}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={{ flex: 1 }}>
              <Text style={[styles.name, { color: colors.text }]}>{item.name}</Text>
              <Text style={[styles.weight, { color: colors.tabIconDefault }]}>250 g</Text>

              {/* Quantity Selector */}
              <View style={styles.qtyRow}>
                <TouchableOpacity onPress={() => updateQty(item.id, item.qty - 1)}>
                  <Ionicons name="remove" size={18} color={colors.text} />
                </TouchableOpacity>
                <Text style={[styles.qty, { color: colors.text }]}>{item.qty}</Text>
                <TouchableOpacity onPress={() => updateQty(item.id, item.qty + 1)}>
                  <Ionicons name="add" size={18} color={colors.text} />
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.right}>
              <Text style={[styles.price, { color: colors.text }]}>
                ${(item.price * item.qty).toFixed(2)}
              </Text>
              <TouchableOpacity onPress={() => removeItem(item.id)}>
                <Ionicons name="trash-outline" size={18} color={COLORS.danger} />
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListFooterComponent={
          <View>
            {/* Price Summary */}
            <View style={[styles.summary, { backgroundColor: colors.card }]}>
              <Row label="Order" value={`$${subtotal.toFixed(2)}`} color={colors.text} />
              <Row label="Delivery fee" value={`$${delivery.toFixed(2)}`} color={colors.text} />
              <View style={[styles.divider, { backgroundColor: colors.border }]} />
              <Row label="Total" value={`$${total.toFixed(2)}`} bold color={colors.text} />
            </View>
            <View style={{ height: 100 }} />
          </View>
        }
      />

      {/* Checkout Button fixed at bottom */}
      <TouchableOpacity
        style={[styles.checkoutBtn, { backgroundColor: colors.tint }]}
        onPress={() => {
          if (!user) {
            Alert.alert("Login Required", "Please login to place an order.", [
              { text: "Cancel", style: "cancel" },
              { text: "Login", onPress: () => navigation.navigate(ScreenName.LoginScreen, {}) },
            ]);
            return;
          }
          navigation.navigate(ScreenName.CheckoutScreen, { total });
        }}
      >
        <Text style={styles.checkoutText}>Checkout</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

// Reusable row for summary
const Row = ({ label, value, bold, color }: { label: string; value: string; bold?: boolean; color?: string }) => (
  <View style={styles.row}>
    <Text style={[styles.rowText, bold && styles.bold, { color }]}>{label}</Text>
    <Text style={[styles.rowText, bold && styles.bold, { color }]}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  itemCard: {
    flexDirection: "row",
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    alignItems: "center",
    elevation: 2,
  },
  image: { width: 60, height: 60, borderRadius: RADIUS.sm, marginRight: SPACING.md },
  name: { fontSize: 15, fontWeight: "600" },
  weight: { fontSize: 12, marginVertical: 4 },
  qtyRow: { flexDirection: "row", alignItems: "center", marginTop: 4 },
  qty: { marginHorizontal: 12, fontWeight: "600" },
  right: { alignItems: "flex-end", justifyContent: "space-between", minHeight: 60 },
  price: { fontWeight: "600" },
  summary: { borderRadius: RADIUS.md, padding: SPACING.md, marginTop: SPACING.sm },
  row: { flexDirection: "row", justifyContent: "space-between", marginVertical: 6 },
  rowText: { fontSize: 14 },
  bold: { fontWeight: "700" },
  divider: { height: 1, marginVertical: 10 },
  checkoutBtn: {
    position: "absolute",
    left: SPACING.md,
    right: SPACING.md,
    bottom: SPACING.md,
    padding: SPACING.md,
    borderRadius: RADIUS.lg,
    alignItems: "center",
    elevation: 4,
  },
  checkoutText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  emptyContainer: { flex: 1, justifyContent: "center", alignItems: "center", padding: SPACING.xl },
  emptyTitle: { fontSize: 22, fontWeight: "700", marginTop: SPACING.lg, marginBottom: SPACING.sm },
  emptySubtitle: { fontSize: 16, textAlign: "center", marginBottom: SPACING.xl, lineHeight: 24 },
  startShoppingBtn: { paddingVertical: SPACING.md, paddingHorizontal: SPACING.xl, borderRadius: RADIUS.md },
  startShoppingText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
