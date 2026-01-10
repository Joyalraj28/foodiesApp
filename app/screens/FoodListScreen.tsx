import { RootStackParmList } from "@/constants/RootStackParmList";
import ScreenName from "@/constants/ScreenName";
import { COLORS, RADIUS, SPACING } from "@/constants/theme";
import { CartContext } from "@/context/CartContext";
import { useFirestore } from "@/hooks/useFirestore";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React, { useContext, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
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

export default function FoodListScreen({ route, navigation }: Props) {
  const { categoryName } = route.params;
  const [foods, setFoods] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(true);
  const { queryCollection } = useFirestore();

  // Access cart functions
  const { addToCart } = useContext(CartContext);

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
          { justifyContent: "center", alignItems: "center", flex: 1 },
        ]}
      >
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        contentContainerStyle={{ padding: SPACING.md }}
        data={foods}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>${item.price}</Text>

              <TouchableOpacity
                style={styles.addBtn}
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
    backgroundColor: COLORS.background,
  },
  card: {
    backgroundColor: COLORS.card,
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
    color: COLORS.muted,
  },
  addBtn: {
    backgroundColor: COLORS.primary,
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
