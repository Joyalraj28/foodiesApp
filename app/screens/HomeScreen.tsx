import { RootStackParmList } from "@/constants/RootStackParmList";
import ScreenName from "@/constants/ScreenName";
import { COLORS, RADIUS, SPACING } from "@/constants/theme";
import { useFirestore } from "@/hooks/useFirestore";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useEffect, useState } from "react";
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
type Props = NativeStackScreenProps<RootStackParmList, ScreenName.HomeScreen>;

// Assuming Category type is defined elsewhere or will be added.
// For now, using a placeholder if not explicitly defined.
type Category = {
  name: string;
  image: string;
  // Add other properties if known
};

/**
 * Home screen:
 * - Shows categories
 * - Navigates to food list on tap
 */
const HomeScreen = ({ navigation }: Props) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const { useCollectionListener } = useFirestore();

  useEffect(() => {
    // Real-time listener using hook
    const unsubscribe = useCollectionListener("categories", (data) => {
      setCategories(data as Category[]);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <View
        style={[
          styles.container,
          { justifyContent: "center", alignItems: "center" },
        ]}
      >
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={categories}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        keyExtractor={(item) => item.name} // Using name as ID based on seed logic
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate(ScreenName.FoodListScreen, {
                categoryName: item.name,
              })
            }
          >
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.title}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: SPACING.md,
  },
  card: {
    backgroundColor: COLORS.card,
    width: "48%",
    borderRadius: RADIUS.md,
    marginBottom: SPACING.md,
    overflow: "hidden",
    elevation: 3,
  },
  image: {
    width: "100%",
    height: 100,
  },
  title: {
    padding: SPACING.sm,
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
});
