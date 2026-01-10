import { COLORS } from "@/constants/theme";
import { CartContext } from "@/context/CartContext";
import { Ionicons } from "@expo/vector-icons";
import { useContext } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function CartIcon({ onPress }: { onPress: () => void }) {
  const { cart } = useContext(CartContext);
  const count = cart.reduce((sum, i) => sum + i.qty, 0);

  return (
    <TouchableOpacity onPress={onPress} style={styles.wrapper}>
      <View style={styles.iconBox}>
        <Ionicons name="cart-outline" size={26} />

        {count > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{count > 99 ? "99+" : count}</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginRight: 16,
    display: "contents",
    backgroundColor: "red",
  },

  iconBox: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
  },

  badge: {
    position: "absolute",
    top: -4,
    right: -4,
    backgroundColor: COLORS.primary,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
  },

  badgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
  },
});
