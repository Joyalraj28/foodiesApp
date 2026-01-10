import { RootStackParmList } from "@/constants/RootStackParmList";
import ScreenName from "@/constants/ScreenName";
import { COLORS, RADIUS, SPACING } from "@/constants/theme";
import { CartContext } from "@/context/CartContext";
import { useAuth } from "@/hooks/useAuth"; // Added useAuth import
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useContext } from "react";
import {
  Alert,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CartScreen() {
  const { cart, updateQty, removeItem } = useContext(CartContext);
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParmList>>();
  const { user } = useAuth(); // Added useAuth hook

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const delivery = 5;
  const total = subtotal + delivery;

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.container}>
        {cart.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons
              name="cart-outline"
              size={80}
              color={COLORS.muted || "#ccc"}
            />
            <Text style={styles.emptyTitle}>Your cart is empty</Text>
            <Text style={styles.emptySubtitle}>
              Looks like you haven't added anything to your cart yet.
            </Text>
            <TouchableOpacity
              style={styles.startShoppingBtn}
              onPress={() => navigation.navigate(ScreenName.HomeTab as any)}
            >
              <Text style={styles.startShoppingText}>Start Shopping</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            {/* CART LIST */}
            <FlatList
              data={cart}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 100 }}
              renderItem={({ item }) => (
                <View style={styles.itemCard}>
                  <Image
                    source={{
                      uri: item.image,
                    }}
                    style={styles.image}
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.name}>{item.name}</Text>
                    <Text style={styles.weight}>250 g</Text>

                    <View style={styles.qtyRow}>
                      <TouchableOpacity
                        onPress={() => updateQty(item.id, item.qty - 1)}
                      >
                        <Ionicons name="remove" size={18} />
                      </TouchableOpacity>

                      <Text style={styles.qty}>{item.qty}</Text>

                      <TouchableOpacity
                        onPress={() => updateQty(item.id, item.qty + 1)}
                      >
                        <Ionicons name="add" size={18} />
                      </TouchableOpacity>
                    </View>
                  </View>

                  <View style={styles.right}>
                    <Text style={styles.price}>
                      ${(item.price * item.qty).toFixed(2)}
                    </Text>

                    <TouchableOpacity
                      onPress={() => {
                        removeItem(item.id);
                      }}
                    >
                      <Ionicons
                        name="trash-outline"
                        size={18}
                        color={COLORS.danger}
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              )}
              ListFooterComponent={
                <View>
                  {/* PROMO */}
                  <View style={styles.promoBox}>
                    <TextInput
                      placeholder="Enter coupon code"
                      style={styles.input}
                    />
                    <TouchableOpacity style={styles.applyBtn}>
                      <Text style={styles.applyText}>Apply</Text>
                    </TouchableOpacity>
                  </View>

                  {/* SUMMARY */}
                  <View style={styles.summary}>
                    <Row label="Order" value={`$${subtotal.toFixed(2)}`} />
                    <Row
                      label="Delivery fee"
                      value={`$${delivery.toFixed(2)}`}
                    />
                    <View style={styles.divider} />
                    <Row label="Total" value={`$${total.toFixed(2)}`} bold />
                  </View>
                  {/* Spacer for checkout button */}
                  <View style={{ height: 100 }} />
                </View>
              }
            />

            {/* CHECKOUT */}
            <TouchableOpacity
              style={styles.checkoutBtn}
              onPress={() => {
                if (cart.length === 0) return;

                if (!user) {
                  Alert.alert(
                    "Login Required",
                    "Please login to place an order.",
                    [
                      { text: "Cancel", style: "cancel" },
                      {
                        text: "Login",
                        onPress: () =>
                          navigation.navigate(ScreenName.LoginScreen, {}),
                      },
                    ]
                  );
                  return;
                }

                navigation.navigate(ScreenName.CheckoutScreen, { total });
              }}
            >
              <Text style={styles.checkoutText}>Checkout</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

/* ---------------- SMALL COMPONENT ---------------- */

const Row = ({
  label,
  value,
  bold,
}: {
  label: string;
  value: string;
  bold?: boolean;
}) => (
  <View style={styles.row}>
    <Text style={[styles.rowText, bold && styles.bold]}>{label}</Text>
    <Text style={[styles.rowText, bold && styles.bold]}>{value}</Text>
  </View>
);

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: SPACING.md,
  },

  itemCard: {
    flexDirection: "row",
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    alignItems: "center",
  },

  image: {
    width: 60,
    height: 60,
    borderRadius: RADIUS.sm,
    marginRight: SPACING.md,
  },

  name: {
    fontSize: 15,
    fontWeight: "600",
  },

  weight: {
    fontSize: 12,
    color: COLORS.muted,
    marginVertical: 4,
  },

  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  qty: {
    marginHorizontal: 12,
    fontWeight: "600",
  },

  right: {
    alignItems: "flex-end",
    justifyContent: "space-between",
    minHeight: 60,
  },

  price: {
    fontWeight: "600",
  },

  promoBox: {
    flexDirection: "row",
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.sm,
    marginBottom: SPACING.md,
  },

  input: {
    flex: 1,
    paddingHorizontal: SPACING.sm,
  },

  applyBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.sm,
    justifyContent: "center",
  },

  applyText: {
    color: "#fff",
    fontWeight: "600",
  },

  summary: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 6,
  },

  rowText: {
    fontSize: 14,
  },

  bold: {
    fontWeight: "700",
  },

  divider: {
    height: 1,
    backgroundColor: "#eee",
    marginVertical: 10,
  },

  checkoutBtn: {
    position: "absolute",
    left: SPACING.md,
    right: SPACING.md,
    bottom: SPACING.md,
    backgroundColor: COLORS.primary,
    padding: SPACING.md,
    borderRadius: RADIUS.lg,
    alignItems: "center",
  },

  checkoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: SPACING.xl,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: COLORS.text,
    marginTop: SPACING.lg,
    marginBottom: SPACING.sm,
  },
  emptySubtitle: {
    fontSize: 16,
    color: COLORS.textSecondary || "#666",
    textAlign: "center",
    marginBottom: SPACING.xl,
    lineHeight: 24,
  },
  startShoppingBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl,
    borderRadius: RADIUS.md,
  },
  startShoppingText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
