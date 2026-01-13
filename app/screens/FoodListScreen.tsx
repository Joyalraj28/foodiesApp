import { RootStackParmList } from "@/constants/RootStackParmList";
import ScreenName from "@/constants/ScreenName";
import { RADIUS, SPACING } from "@/constants/theme";
import { CartContext } from "@/context/CartContext";
import { useTheme } from "@/context/ThemeContext";
import { useFirestore } from "@/hooks/useFirestore";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React, { useContext, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

//Parmetter types
type Props = NativeStackScreenProps<
  RootStackParmList,
  ScreenName.FoodListScreen
>;

interface FoodItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

/**
 * FOOD LIST SCREEN
 *
 * Displays a list of foods for a specific category (e.g., all Pizzas).
 * Users can see price, description, and add items to their cart.
 */
export default function FoodListScreen({ route, navigation }: Props) {
  const { colors } = useTheme();
  const { categoryName } = route.params;
  const [foods, setFoods] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(true);
  const { queryCollection } = useFirestore();

  // Access cart functions
  const { addToCart } = useContext(CartContext);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadFoods();
    setRefreshing(false);
  };

  useEffect(() => {
    loadFoods();
  }, [categoryName]);

  const loadFoods = async () => {
    setLoading(true);
    const result = await queryCollection(
      "foods",
      "category",
      "==",
      categoryName
    );

    if (result.success && result.data) {
      setFoods(result.data as FoodItem[]);
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <View
        style={[
          styles.container,
          {
            justifyContent: "center",
            alignItems: "center",
            flex: 1,
            backgroundColor: colors.background,
          },
        ]}
      >
        <ActivityIndicator size="large" color={colors.tint} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        contentContainerStyle={{ padding: SPACING.md }}
        data={foods}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.card, { backgroundColor: colors.card }]}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.info}>
              <Text style={[styles.name, { color: colors.text }]}>
                {item.name}
              </Text>
              <Text style={[styles.price, { color: colors.text }]}>
                ${item.price}
              </Text>

              <TouchableOpacity
                style={[styles.addBtn, { backgroundColor: colors.tint }]}
                onPress={() => addToCart(item)}
              >
                <Text style={styles.addText}>Add to Cart</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  card: {
    borderRadius: RADIUS.md,
    marginBottom: SPACING.md,
    overflow: "hidden",
    elevation: 3,
  },
  image: {
    width: "100%",
    height: 130,
  },
  info: {
    padding: SPACING.md,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
  },
  price: {
    marginVertical: 6,
  },
  addBtn: {
    padding: SPACING.sm,
    borderRadius: RADIUS.sm,
    alignItems: "center",
    marginTop: SPACING.sm,
  },
  addText: {
    color: "#fff",
    fontWeight: "600",
  },
});
