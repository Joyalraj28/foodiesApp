import { RootStackParmList } from "@/constants/RootStackParmList";
import { COLORS, RADIUS, SPACING } from "@/constants/theme";
import { useTheme } from "@/context/ThemeContext";
import { useDataSeeding } from "@/hooks/useDataSeeding";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React, { useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Props = NativeStackScreenProps<RootStackParmList, "Settings">;

/**
 * Settings Screen Component
 *
 * Provides configuration options for the application.
 *
 * Features:
 * - Toggle Dark/Light theme (persisted via ThemeContext).
 * - Developer Mode: Hidden toggle to enable advanced features like data seeding.
 * - Data Seeding: Tools to bulk import/remove sample data (only visible in Developer Mode).
 *
 * @param {Props} props - Navigation props.
 * @returns {JSX.Element} The rendered Settings screen.
 */
const SettingsScreen = ({ navigation }: Props) => {
  const { isDark, toggleTheme, colors } = useTheme();
  const { seedFromJSON, deleteSeededData } = useDataSeeding();
  const [developerMode, setDeveloperModeState] = useState(false);
  const [addSeedLoading, setAddSeedLoading] = useState(false);
  const [removeSeedLoading, setRemoveSeedLoading] = useState(false);

  React.useEffect(() => {
    loadDeveloperMode();
  }, []);

  /**
   * Loads the saved Developer Mode preference from AsyncStorage on mount.
   */
  const loadDeveloperMode = async () => {
    try {
      console.log("Loading developer mode...");
      const savedMode = await AsyncStorage.getItem("developer_mode");
      console.log("Saved developer mode value:", savedMode);
      if (savedMode !== null) {
        setDeveloperModeState(JSON.parse(savedMode));
      }
    } catch (error) {
      console.error("Failed to load developer mode", error);
    }
  };

  const setDeveloperMode = async (value: boolean) => {
    console.log("Setting developer mode to:", value);
    setDeveloperModeState(value);
    try {
      await AsyncStorage.setItem("developer_mode", JSON.stringify(value));
      console.log("Developer mode saved to AsyncStorage");
    } catch (error) {
      console.error("Failed to save developer mode", error);
    }
  };

  /**
   * Triggers the data seeding process.
   * WARNING: This can overwrite existing data.
   */
  const handleSeedData = async () => {
    Alert.alert(
      "Seed Data",
      "Are you sure you want to seed the database? This may overwrite existing data.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Seed",
          onPress: async () => {
            setAddSeedLoading(true);
            const result = await seedFromJSON();
            setAddSeedLoading(false);
            if (result.success) {
              Alert.alert("Success", "Data seeded successfully");
            } else {
              Alert.alert("Error", result.error || "Failed to seed data");
            }
          },
        },
      ]
    );
  };

  const handleRemoveData = async () => {
    Alert.alert(
      "Remove Seed Data",
      "Are you sure you want to remove ALL seeded categories and foods? User data will NOT be affected.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Remove",
          style: "destructive",
          onPress: async () => {
            setRemoveSeedLoading(true);
            const result = await deleteSeededData();
            setRemoveSeedLoading(false);
            if (result.success) {
              Alert.alert(
                "Success",
                "Categories and foods removed successfully"
              );
            } else {
              Alert.alert("Error", result.error || "Failed to remove data");
            }
          },
        },
      ]
    );
  };

  const SettingItem = ({
    icon,
    title,
    value,
    onValueChange,
    type = "switch",
    onPress,
  }: {
    icon: string;
    title: string;
    value?: boolean;
    onValueChange?: (val: boolean) => void;
    type?: "switch" | "button" | "link";
    onPress?: () => void;
  }) => (
    <TouchableOpacity
      style={[styles.item, { backgroundColor: colors.card }]}
      onPress={type !== "switch" ? onPress : undefined}
      disabled={type === "switch"}
    >
      <View style={styles.itemLeft}>
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: isDark ? "#333" : "#F0F0F0" },
          ]}
        >
          <Ionicons name={icon as any} size={22} color={colors.tint} />
        </View>
        <Text style={[styles.itemTitle, { color: colors.text }]}>{title}</Text>
      </View>
      {type === "switch" && (
        <Switch
          value={value}
          onValueChange={onValueChange}
          trackColor={{ false: "#767577", true: colors.tint }}
          thumbColor={value ? "#ffffff" : "#f4f3f4"}
        />
      )}
      {type === "link" && (
        <Ionicons name="chevron-forward" size={20} color={colors.icon} />
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
      edges={["bottom"]}
    >
      <ScrollView contentContainerStyle={styles.container}>
        {/* Appearance Settings Section */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Appearance
        </Text>
        <SettingItem
          icon="moon"
          title="Dark Mode"
          value={isDark}
          onValueChange={toggleTheme}
        />

        {/* Developer Settings Section */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Developer
        </Text>
        <SettingItem
          icon="code-slash"
          title="Developer Mode"
          value={developerMode}
          onValueChange={setDeveloperMode}
        />

        {/* Developer Mode specific actions, visible only when developer mode is enabled */}
        {developerMode && (
          <View style={styles.devSection}>
            <TouchableOpacity
              style={[
                styles.actionButton,
                { borderColor: COLORS.success, backgroundColor: "transparent" },
              ]}
              onPress={handleSeedData}
              disabled={addSeedLoading}
            >
              <Ionicons name="cloud-upload" size={20} color={COLORS.success} />
              <Text
                style={[styles.actionButtonText, { color: COLORS.success }]}
              >
                {addSeedLoading ? "Processing..." : "Seed Database"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.actionButton,
                { borderColor: COLORS.danger, backgroundColor: "transparent" },
              ]}
              onPress={handleRemoveData}
              disabled={removeSeedLoading}
            >
              <Ionicons name="trash" size={20} color={COLORS.danger} />
              <Text style={[styles.actionButtonText, { color: COLORS.danger }]}>
                {removeSeedLoading ? "Processing..." : "Remove Seed Data"}
              </Text>
            </TouchableOpacity>

            <Text style={[styles.devNote, { color: colors.text }]}>
              Developer mode enabled. Advanced logs are visible in console.
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default SettingsScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    padding: SPACING.md,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    textTransform: "uppercase",
    marginBottom: SPACING.sm,
    marginTop: SPACING.md,
    marginLeft: SPACING.xs,
    opacity: 0.7,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    marginBottom: SPACING.sm,
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
  },
  itemLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.md,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: "500",
  },
  devSection: {
    marginTop: SPACING.sm,
    padding: SPACING.md,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderStyle: "dashed",
    marginBottom: SPACING.sm,
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: "600",
    marginLeft: SPACING.sm,
  },
  devNote: {
    fontSize: 12,
    textAlign: "center",
    opacity: 0.6,
  },
});
