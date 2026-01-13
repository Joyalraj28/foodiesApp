import { RootStackParmList } from "@/constants/RootStackParmList";
import ScreenName from "@/constants/ScreenName";
import { RADIUS, SPACING } from "@/constants/theme";
import { useTheme } from "@/context/ThemeContext";
import { useFirestore } from "@/hooks/useFirestore";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

/**
 * HOME SCREEN
 *
 * This is the first screen users see. It displays categories of food.
 * Users can tap on a category to see the food items available in it.
 */
export default function HomeScreen() {
  const { colors } = useTheme(); // Get current theme colors (Dark/Light)
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParmList>>();

  // List of food categories (Pizza, Burger, etc.)
  const { getAllDocuments } = useFirestore();
  const [categories, setCategories] = useState<any[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadCategories();
    setRefreshing(false);
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      console.log("Fetching categories...");
      const result = await getAllDocuments("categories"); // Try plural 'categories' first, common convention
      console.log("Fetch result:", result);

      if (result.success && result.data && result.data.length > 0) {
        setCategories(result.data);
      } else {
        // Fallback or retry with 'category' if 'categories' failed/empty
        const resultSingular = await getAllDocuments("category");
        console.log("Fetch result (singular):", resultSingular);
        if (resultSingular.success && resultSingular.data) {
          setCategories(resultSingular.data);
        }
      }
    } catch (e) {
      console.error("Error loading categories:", e);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        data={categories}
        keyExtractor={(item) => item.name}
        numColumns={2} // Show 2 cards per row
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        renderItem={({ item }) => (
          // Category Card
          <TouchableOpacity
            style={[styles.card, { backgroundColor: colors.card }]}
            onPress={() =>
              navigation.navigate(ScreenName.FoodListScreen, {
                categoryName: item.name,
              })
            }
          >
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={[styles.title, { color: colors.text }]}>
              {item.name}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: SPACING.md,
  },
  card: {
    width: "48%",
    borderRadius: RADIUS.md,
    marginBottom: SPACING.md,
    overflow: "hidden",
    elevation: 3,
  },
  image: {
    width: "100%",
    height: 120,
    resizeMode: "cover",
  },
  title: {
    padding: SPACING.sm,
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
});
