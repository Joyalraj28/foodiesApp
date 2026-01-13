import { RootStackParmList } from "@/constants/RootStackParmList";
import { RADIUS, SPACING } from "@/constants/theme";
import { useTheme } from "@/context/ThemeContext";
import { useAuth } from "@/hooks/useAuth";
import { useOrderHook } from "@/hooks/useOrderHook";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Props = NativeStackScreenProps<RootStackParmList, "OrderHistory">;

/**
 * ORDER HISTORY SCREEN
 *
 * Shows a list of all past orders placed by the user.
 * It fetches data from Firestore and displays date, items, status, and total price.
 */
const OrderHistoryScreen = ({ navigation }: Props) => {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth(); // Current logged-in user
  const { getUserOrders } = useOrderHook(); // Hook to fetch orders
  const { colors } = useTheme(); // Theme colors

  useEffect(() => {
    loadOrders();
  }, [user]);

  // Load orders from Firebase
  const loadOrders = async () => {
    if (!user) {
      setLoading(false);
      return;
    }

    setLoading(true);
    const result = await getUserOrders(user.uid);

    if (result.success && result.data) {
      setOrders(result.data);
    } else {
      console.error("Error fetching orders:", result.error);
    }
    setLoading(false);
  };

  // Helper to format date nicely
  const formatDate = (date: any) => {
    if (!date) return "";
    const d = date.seconds ? new Date(date.seconds * 1000) : new Date(date);
    return (
      d.toLocaleDateString() +
      " " +
      d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    );
  };

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
      edges={["top"]}
    >
      {/* Header */}
      <View
        style={[
          styles.header,
          { backgroundColor: colors.card, borderBottomColor: colors.border },
        ]}
      >
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={[styles.backText, { color: colors.tint }]}>Back</Text>
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>
          My Orders
        </Text>
        <View style={{ width: 40 }} />
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.tint} />
        </View>
      ) : orders.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={[styles.emptyText, { color: colors.tabIconDefault }]}>
            No orders found.
          </Text>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            // Individual Order Card
            <View style={[styles.orderCard, { backgroundColor: colors.card }]}>
              <View style={styles.orderHeader}>
                <View>
                  <Text
                    style={[styles.orderDate, { color: colors.tabIconDefault }]}
                  >
                    {formatDate(item.createdAt)}
                  </Text>
                  <Text style={[styles.orderUser, { color: colors.tint }]}>
                    {item.userName || "Unknown User"}
                  </Text>
                </View>
                <View
                  style={[
                    styles.statusBadge,
                    item.status === "placed"
                      ? { backgroundColor: "#E3F2FD" }
                      : {},
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      item.status === "placed" ? { color: "#1976D2" } : {},
                    ]}
                  >
                    {item.status.toUpperCase()}
                  </Text>
                </View>
              </View>

              <View style={styles.itemsList}>
                {item.items.map((cartItem: any, index: number) => (
                  <Text
                    key={index}
                    style={[styles.itemText, { color: colors.text }]}
                    numberOfLines={1}
                  >
                    {cartItem.qty}x {cartItem.name}
                  </Text>
                ))}
              </View>

              <View
                style={[styles.divider, { backgroundColor: colors.border }]}
              />

              <View style={styles.orderFooter}>
                <Text style={[styles.totalLabel, { color: colors.text }]}>
                  Total
                </Text>
                <Text style={[styles.totalAmount, { color: colors.price }]}>
                  ${item.totalAmount?.toFixed(2)}
                </Text>
              </View>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
};

export default OrderHistoryScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: SPACING.md,
    borderBottomWidth: 1,
  },
  backText: {
    fontSize: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontSize: 16,
  },
  listContent: {
    padding: SPACING.md,
  },
  orderCard: {
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  orderDate: {
    fontSize: 14,
    marginBottom: 2,
  },
  orderUser: {
    fontSize: 12,
    fontWeight: "500",
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    backgroundColor: "#eee",
  },
  statusText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#555",
  },
  itemsList: {
    marginBottom: 10,
  },
  itemText: {
    fontSize: 14,
    marginBottom: 2,
  },
  divider: {
    height: 1,
    marginBottom: 10,
  },
  orderFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  totalLabel: {
    fontSize: 14,
    fontWeight: "600",
  },
  totalAmount: {
    fontSize: 16,
    fontWeight: "bold",
  },
});
