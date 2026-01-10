import { TabParamList } from "@/constants/RootStackParmList";
import ScreenName from "@/constants/ScreenName";
import { COLORS, RADIUS, SPACING } from "@/constants/theme";
import { useAuth } from "@/hooks/useAuth";
import { useDataSeeding } from "@/hooks/useDataSeeding";
import { useFirestore } from "@/hooks/useFirestore";
import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import React, { useEffect, useState } from "react";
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

// Parameter types
type Props = BottomTabScreenProps<TabParamList, "Profile">;

/**
 * Profile screen:
 * - User information
 * - Account settings
 * - Order history
 * - Logout functionality
 */
const Profile = ({ navigation }: Props) => {
  const [userProfile, setUserProfile] = useState<any>(null);
  const { setDocument, getDocument } = useFirestore(); // Added getDocument
  const { user, logout, updateUserName } = useAuth();
  const { seedFromJSON } = useDataSeeding(); // Restored seedFromJSON
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState("");

  // Load user profile on mount
  useEffect(() => {
    const fetchUserProfile = async () => {
      if (!user) {
        setUserProfile(null);
        setLoading(false);
        return;
      }

      setLoading(true);
      // Fetch user profile from Firestore
      const result = await getDocument("users", user.uid);
      if (result.success && result.data) {
        setUserProfile(result.data);
        setEditName((result.data as any).name || "");
      } else {
        // If no profile found, default to auth info
        const initialName = user.displayName || "User";
        setUserProfile({
          name: initialName,
          email: user.email,
        });
        setEditName(initialName);
      }
      setLoading(false);
    };
    fetchUserProfile();
  }, [user]);

  const handleEditToggle = async () => {
    if (isEditing) {
      // Save changes
      if (!editName.trim()) {
        Alert.alert("Error", "Name cannot be empty");
        return;
      }

      setLoading(true);

      // 1. Update Auth Profile
      await updateUserName(editName);

      // 2. Update Firestore
      if (user) {
        await setDocument("users", user.uid, {
          ...userProfile,
          name: editName,
          email: user.email, // Ensure email is preserved
          updatedAt: new Date(),
        });

        // Update local state
        setUserProfile({ ...userProfile, name: editName });
      }

      setLoading(false);
      setIsEditing(false);
      Alert.alert("Success", "Profile updated successfully");
    } else {
      // Start editing
      setIsEditing(true);
    }
  };

  const handleLogout = async () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Logout",
          onPress: async () => {
            await logout();
            // Navigate to login
            navigation.getParent()?.navigate(ScreenName.LoginScreen, {});
          },
          style: "destructive",
        },
      ],
      { cancelable: true }
    );
  };

  const handleSeedFromJSON = async () => {
    Alert.alert("Seeding...", "Starting data import...");
    setLoading(true);
    const result = await seedFromJSON();
    setLoading(false);
    if (result.success) {
      Alert.alert("Success", result.message || "Data imported successfully");
    } else {
      Alert.alert("Error", result.error || "Failed to import data");
    }
  };

  const menuItems = [
    {
      id: "1",
      icon: "📝",
      title: "Order History",
      onPress: () => {
        // @ts-ignore
        navigation.navigate(ScreenName.OrderHistoryScreen, {});
      },
    },
    {
      id: "2",
      icon: "📍",
      title: "Delivery Addresses",
      onPress: () => {
        // Navigate to addresses
        console.log("Delivery Addresses");
      },
    },
    {
      id: "3",
      icon: "💳",
      title: "Payment Methods",
      onPress: () => {
        // Navigate to payment methods
        console.log("Payment Methods");
      },
    },
    {
      id: "4",
      icon: "⚙️",
      title: "Settings",
      onPress: () => {
        // Navigate to settings
        console.log("Settings");
      },
    },
    {
      id: "5",
      icon: "❓",
      title: "Help & Support",
      onPress: () => {
        // Navigate to help
        console.log("Help & Support");
      },
    },
    {
      id: "6",
      icon: "ℹ️",
      title: "About",
      onPress: () => {
        // Navigate to about
        console.log("About");
      },
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <ScrollView style={styles.container}>
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={COLORS.primary} />
          </View>
        ) : !user ? (
          // Guest View
          <View style={styles.guestContainer}>
            <Text style={styles.guestTitle}>Welcome to Foodies!</Text>
            <Text style={styles.guestSubtitle}>
              Log in to view your profile, orders, and saved addresses.
            </Text>
            <TouchableOpacity
              style={styles.loginButton}
              onPress={() =>
                navigation.getParent()?.navigate(ScreenName.LoginScreen, {})
              }
            >
              <Text style={styles.loginButtonText}>Login</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.signupButton}
              onPress={() =>
                navigation.getParent()?.navigate(ScreenName.SignUpScreen, {})
              }
            >
              <Text style={styles.signupButtonText}>Create Account</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            {/* User Info Card */}
            <View style={styles.userCard}>
              <View style={styles.avatarContainer}>
                <Text style={styles.avatarText}>
                  {userProfile?.name?.charAt(0).toUpperCase() || "U"}
                </Text>
              </View>

              {isEditing ? (
                <TextInput
                  style={styles.nameInput}
                  value={editName}
                  onChangeText={setEditName}
                  placeholder="Enter Name"
                  autoFocus
                />
              ) : (
                <Text style={styles.userName}>
                  {userProfile?.name || "User"}
                </Text>
              )}

              <Text style={styles.userEmail}>{userProfile?.email || ""}</Text>

              <TouchableOpacity
                style={styles.editButton}
                onPress={handleEditToggle}
              >
                <Text style={styles.editButtonText}>
                  {isEditing ? "Save Profile" : "Edit Profile"}
                </Text>
              </TouchableOpacity>

              {/* Seed Data Button */}
              <TouchableOpacity
                style={[
                  styles.editButton,
                  { marginTop: 10, borderColor: COLORS.success || "green" },
                ]}
                onPress={handleSeedFromJSON}
              >
                <Text
                  style={[
                    styles.editButtonText,
                    { color: COLORS.success || "green" },
                  ]}
                >
                  Seed Data
                </Text>
              </TouchableOpacity>
            </View>

            {/* Menu Items */}
            <View style={styles.menuContainer}>
              {menuItems.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.menuItem}
                  onPress={item.onPress}
                >
                  <View style={styles.menuItemLeft}>
                    <Text style={styles.menuIcon}>{item.icon}</Text>
                    <Text style={styles.menuTitle}>{item.title}</Text>
                  </View>
                  <Text style={styles.menuArrow}>›</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Logout Button */}
            <TouchableOpacity
              style={styles.logoutButton}
              onPress={handleLogout}
            >
              <Text style={styles.logoutButtonText}>Logout</Text>
            </TouchableOpacity>

            {/* App Version */}
            <Text style={styles.versionText}>Version 1.0.0</Text>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    minHeight: 300,
  },
  userCard: {
    backgroundColor: COLORS.card,
    margin: SPACING.md,
    borderRadius: RADIUS.md,
    padding: SPACING.lg,
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: SPACING.md,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  nameInput: {
    fontSize: 22,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: SPACING.xs,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.primary,
    minWidth: 150,
    textAlign: "center",
  },
  userName: {
    fontSize: 22,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  userEmail: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: SPACING.md,
  },
  editButton: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  editButtonText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: "600",
  },
  menuContainer: {
    backgroundColor: COLORS.card,
    margin: SPACING.md,
    marginTop: 0,
    borderRadius: RADIUS.md,
    overflow: "hidden",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  menuItemLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  menuIcon: {
    fontSize: 24,
    marginRight: SPACING.md,
  },
  menuTitle: {
    fontSize: 16,
    color: COLORS.text,
    fontWeight: "500",
  },
  menuArrow: {
    fontSize: 28,
    color: COLORS.textSecondary,
    fontWeight: "300",
  },
  logoutButton: {
    backgroundColor: COLORS.danger,
    margin: SPACING.md,
    marginTop: SPACING.lg,
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  logoutButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  guestContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: SPACING.xl,
    marginTop: 50,
  },
  guestTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  guestSubtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: "center",
    marginBottom: SPACING.xl * 2,
    lineHeight: 24,
  },
  loginButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl * 2,
    borderRadius: RADIUS.md,
    marginBottom: SPACING.md,
    width: "100%",
    alignItems: "center",
  },
  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },
  signupButton: {
    backgroundColor: "transparent",
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl * 2,
    borderRadius: RADIUS.md,
    borderWidth: 2,
    borderColor: COLORS.primary,
    width: "100%",
    alignItems: "center",
  },
  signupButtonText: {
    color: COLORS.primary,
    fontSize: 18,
    fontWeight: "bold",
  },
  versionText: {
    textAlign: "center",
    color: COLORS.textSecondary,
    fontSize: 12,
    marginVertical: SPACING.lg,
  },
});
