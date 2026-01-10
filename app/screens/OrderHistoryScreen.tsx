import { RootStackParmList } from "@/constants/RootStackParmList";
import { COLORS, RADIUS, SPACING } from "@/constants/theme";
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

const OrderHistoryScreen = ({ navigation }: Props) => {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { getUserOrders } = useOrderHook();

  useEffect(() => {
    loadOrders();
  }, [user]);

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

  const formatDate = (date: any) => {
    if (!date) return "";
    // Handle Firestore timestamp
    const d = date.seconds ? new Date(date.seconds * 1000) : new Date(date);
    return (
      d.toLocaleDateString() +
      " " +
      d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Orders</Text>
        <View style={{ width: 40 }} />
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      ) : orders.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No orders found.</Text>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <View style={styles.orderCard}>
              <View style={styles.orderHeader}>
                <View>
                  <Text style={styles.orderDate}>
                    {formatDate(item.createdAt)}
                  </Text>
                  <Text style={styles.orderUser}>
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
                  <Text key={index} style={styles.itemText} numberOfLines={1}>
                    {cartItem.qty}x {cartItem.name}
                  </Text>
                ))}
              </View>

              <View style={styles.divider} />

              <View style={styles.orderFooter}>
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.totalAmount}>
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
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: SPACING.md,
    backgroundColor: COLORS.card,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  backText: {
    fontSize: 16,
    color: COLORS.primary,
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
    color: "#888",
  },
  listContent: {
    padding: SPACING.md,
  },
  orderCard: {
    backgroundColor: COLORS.card,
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
    color: "#666",
    marginBottom: 2,
  },
  orderUser: {
    fontSize: 12,
    color: COLORS.primary,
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
    color: COLORS.text,
    marginBottom: 2,
  },
  divider: {
    height: 1,
    backgroundColor: "#eee",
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
    color: COLORS.primary,
  },
});
