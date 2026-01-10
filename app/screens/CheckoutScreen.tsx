import { RootStackParmList } from "@/constants/RootStackParmList";
import ScreenName from "@/constants/ScreenName";
import { COLORS, RADIUS, SPACING } from "@/constants/theme";
import { CartContext } from "@/context/CartContext";
import { useAuth } from "@/hooks/useAuth";
import { useFirestore } from "@/hooks/useFirestore"; // Added useFirestore import
import { useOrderHook } from "@/hooks/useOrderHook";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React, { useContext, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Props = NativeStackScreenProps<RootStackParmList, "Checkout">;

const CheckoutScreen = ({ route, navigation }: Props) => {
  const { total } = route.params;
  const { cart, clearCart } = useContext(CartContext);
  const [loading, setLoading] = useState(false);
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const { user } = useAuth();
  const { placeOrder: placeOrderApi } = useOrderHook();
  const { getDocument } = useFirestore(); // Initialized useFirestore

  const handlePlaceOrder = async () => {
    if (!address.trim()) {
      Alert.alert("Required", "Please enter your delivery address");
      return;
    }

    setLoading(true);

    const currentUser = user;
    if (!currentUser) {
      Alert.alert("Error", "You must be logged in to place an order");
      setLoading(false);
      return;
    }

    let userName = currentUser.displayName;

    // If displayName is missing, try fetching from Firestore
    if (!userName) {
      const userDoc = await getDocument("users", currentUser.uid);
      if (userDoc.success && userDoc.data && (userDoc.data as any).name) {
        userName = (userDoc.data as any).name;
      } else {
        userName = "Unknown User";
      }
    }

    const orderData = {
      userId: currentUser.uid,
      userName: userName,
      userEmail: currentUser.email,
      items: cart,
      totalAmount: total,
      address: address,
      status: "placed",
    };

    const result = await placeOrderApi(orderData);
    setLoading(false);

    if (result.success) {
      clearCart();
      navigation.replace(ScreenName.OrderSuccessScreen, {});
    } else {
      Alert.alert("Error", "Failed to place order: " + result.error);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.container}>
        {/* Order Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Summary</Text>
          <View style={styles.card}>
            {cart.map((item) => (
              <View key={item.id} style={styles.itemRow}>
                <Text style={styles.itemName}>
                  {item.qty}x {item.name}
                </Text>
                <Text style={styles.itemPrice}>
                  ${(item.price * item.qty).toFixed(2)}
                </Text>
              </View>
            ))}
            <View style={styles.divider} />
            <View style={styles.totalRow}>
              <Text style={styles.totalText}>Total to Pay</Text>
              <Text style={styles.totalAmount}>${total.toFixed(2)}</Text>
            </View>
          </View>
        </View>

        {/* Delivery Address */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Delivery Details</Text>
          <View style={styles.card}>
            <Text style={styles.label}>Address</Text>
            <TextInput
              style={[styles.input, { height: 80 }]}
              placeholder="Enter your full address"
              multiline
              value={address}
              onChangeText={setAddress}
              textAlignVertical="top"
            />
          </View>
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.placeOrderBtn}
          onPress={handlePlaceOrder}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={styles.placeOrderText}>
              Place Order - ${total.toFixed(2)}
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default CheckoutScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: SPACING.md,
    backgroundColor: COLORS.card,
  },
  backText: {
    fontSize: 16,
    color: COLORS.primary,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  container: {
    flex: 1,
    padding: SPACING.md,
  },
  section: {
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: SPACING.sm,
    color: COLORS.text,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  itemName: {
    fontSize: 14,
    color: COLORS.text,
    flex: 1,
  },
  itemPrice: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: "600",
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border || "#eee",
    marginVertical: 10,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 5,
  },
  totalText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.primary,
  },
  label: {
    fontSize: 14,
    color: COLORS.textSecondary || "#666",
    marginBottom: 5,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border || "#ddd",
    borderRadius: RADIUS.sm,
    padding: 10,
    fontSize: 14,
    backgroundColor: COLORS.background,
  },
  footer: {
    padding: SPACING.md,
    backgroundColor: COLORS.card,
    borderTopWidth: 1,
    borderTopColor: COLORS.border || "#eee",
  },
  placeOrderBtn: {
    backgroundColor: COLORS.success || "#27AE60",
    padding: 16,
    borderRadius: RADIUS.md,
    alignItems: "center",
  },
  placeOrderText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});
