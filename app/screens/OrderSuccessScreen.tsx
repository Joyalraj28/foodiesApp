import { RootStackParmList } from "@/constants/RootStackParmList";
import ScreenName from "@/constants/ScreenName";
import { COLORS, RADIUS, SPACING } from "@/constants/theme";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Props = NativeStackScreenProps<RootStackParmList, "OrderSuccess">;

/**
 * ORDER SUCCESS SCREEN
 *
 * Displayed after a successful order placement.
 * Congratulates the user and provides links to view orders or return home.
 */
const OrderSuccessScreen = ({ navigation }: Props) => {
  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: COLORS.background }]}
    >
      <View style={styles.content}>
        {/* Success Icon */}
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>🎉</Text>
        </View>

        <Text style={[styles.title, { color: COLORS.text }]}>
          Order Placed!
        </Text>
        <Text style={[styles.message, { color: COLORS.textSecondary }]}>
          Your order has been placed successfully and is being processed.
        </Text>

        {/* Link to Order History */}
        <TouchableOpacity
          style={[styles.viewOrderBtn, { backgroundColor: COLORS.primary }]}
          onPress={() => navigation.replace(ScreenName.OrderHistoryScreen, {})}
        >
          <Text style={styles.viewOrderText}>View My Orders</Text>
        </TouchableOpacity>

        {/* Link back to Home */}
        <TouchableOpacity
          style={styles.homeBtn}
          onPress={() => navigation.popToTop()}
        >
          <Text style={[styles.homeText, { color: COLORS.primary }]}>
            Back to Home
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default OrderSuccessScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: SPACING.xl,
  },
  iconContainer: {
    width: 100,
    height: 100,
    backgroundColor: "#E8F5E9",
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: SPACING.lg,
  },
  icon: {
    fontSize: 50,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: SPACING.sm,
    color: COLORS.text,
  },
  message: {
    fontSize: 16,
    color: COLORS.textSecondary || "#666",
    textAlign: "center",
    marginBottom: 40,
    lineHeight: 24,
  },
  viewOrderBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: RADIUS.md,
    marginBottom: 15,
    width: "100%",
    alignItems: "center",
  },
  viewOrderText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  homeBtn: {
    paddingVertical: 15,
    paddingHorizontal: 40,
    width: "100%",
    alignItems: "center",
  },
  homeText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: "600",
  },
});
