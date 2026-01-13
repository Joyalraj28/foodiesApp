import { RootStackParmList, TabParamList } from "@/constants/RootStackParmList";
import ScreenName from "@/constants/ScreenName";
import { COLORS, RADIUS, SPACING } from "@/constants/theme";
import { useTheme } from "@/context/ThemeContext";
import { useAuth } from "@/hooks/useAuth";
import { useDataSeeding } from "@/hooks/useDataSeeding";
import { useFirestore } from "@/hooks/useFirestore";
import { Ionicons } from "@expo/vector-icons";
import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import { CompositeScreenProps } from "@react-navigation/native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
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
type Props = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, "Profile">,
  NativeStackScreenProps<RootStackParmList>
>;

/**
 * Profile Screen Component
 *
 * Displays user profile information, allows editing of the specific user details (name),
 * provides navigation to other account-related screens (Order History, Settings, Help),
 * and handles user logout.
 *
 * @param {Props} props - Navigation props for the screen.
 * @returns {JSX.Element} The rendered Profile screen.
 */
const Profile = ({ navigation }: Props) => {
  const [userProfile, setUserProfile] = useState<any>(null);
  const { setDocument, getDocument } = useFirestore(); // Added getDocument
  const { user, logout, updateUserName } = useAuth();
  const { seedFromJSON } = useDataSeeding(); // Restored seedFromJSON
  const { colors } = useTheme();
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState("");

  /**
   * Effect hook to fetch and load user profile data from Firestore on component mount
   * or when the user authentication state changes.
   */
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

  /**
   * Toggles the editing state and saves changes to the user's profile.
   *
   * If currently editing, it validates the input name, updates the Display Name in Firebase Auth,
   * updates the user document in Firestore, and then exits editing mode.
   *
   * @returns {Promise<void>}
   */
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

  /**
   * Handles the user logout process.
   * Displays a confirmation alert before proceeding with the logout action.
   * Upon confirmation, calls the logout hook and navigates the user to the Login screen.
   */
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
      icon: (
        <Ionicons style={styles.menuIcon} name="list" color={colors.text} />
      ),
      title: "Order History",
      onPress: () => {
        navigation.navigate(ScreenName.OrderHistoryScreen, {});
      },
    },
    {
      id: "2",
      icon: (
        <Ionicons style={styles.menuIcon} name="settings" color={colors.text} />
      ),
      title: "Settings",
      onPress: () => {
        // Navigate to settings
        navigation.navigate(ScreenName.SettingsScreen, {});
      },
    },
    {
      id: "3",
      icon: (
        <Ionicons style={styles.menuIcon} name="help" color={colors.text} />
      ),
      title: "Help & Support",
      onPress: () => {
        // Navigate to help
        navigation.navigate(ScreenName.LegalContentScreen, { type: "help" });
      },
    },
    {
      id: "4",
      icon: (
        <Ionicons
          style={styles.menuIcon}
          name="information"
          color={colors.text}
        />
      ),
      title: "About",
      onPress: () => {
        // Navigate to about
        navigation.navigate(ScreenName.LegalContentScreen, { type: "about" });
      },
    },
  ];

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
      edges={["top"]}
    >
      <ScrollView
        style={[styles.container, { backgroundColor: colors.background }]}
      >
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.tint} />
          </View>
        ) : !user ? (
          // Guest View
          <View style={styles.guestContainer}>
            <Text style={[styles.guestTitle, { color: colors.text }]}>
              Welcome to Foodies!
            </Text>
            <Text style={[styles.guestSubtitle, { color: colors.text }]}>
              Log in to view your profile, orders, and saved addresses.
            </Text>
            <TouchableOpacity
              style={[styles.loginButton, { backgroundColor: colors.tint }]}
              onPress={() =>
                navigation.getParent()?.navigate(ScreenName.LoginScreen, {})
              }
            >
              <Text style={styles.loginButtonText}>Login</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.signupButton, { borderColor: colors.tint }]}
              onPress={() =>
                navigation.getParent()?.navigate(ScreenName.SignUpScreen, {})
              }
            >
              <Text style={[styles.signupButtonText, { color: colors.tint }]}>
                Create Account
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            {/* User Info Card */}
            <View style={[styles.userCard, { backgroundColor: colors.card }]}>
              <View
                style={[
                  styles.avatarContainer,
                  { backgroundColor: colors.tint },
                ]}
              >
                <Text style={styles.avatarText}>
                  {userProfile?.name?.charAt(0).toUpperCase() || "U"}
                </Text>
              </View>

              {isEditing ? (
                <TextInput
                  style={[
                    styles.nameInput,
                    { color: colors.text, borderBottomColor: colors.tint },
                  ]}
                  value={editName}
                  onChangeText={setEditName}
                  placeholder="Enter Name"
                  placeholderTextColor={colors.text}
                  autoFocus
                />
              ) : (
                <Text style={[styles.userName, { color: colors.text }]}>
                  {userProfile?.name || "User"}
                </Text>
              )}

              <Text style={[styles.userEmail, { color: colors.text }]}>
                {userProfile?.email || ""}
              </Text>

              <TouchableOpacity
                style={[styles.editButton, { borderColor: colors.tint }]}
                onPress={handleEditToggle}
              >
                <Text style={[styles.editButtonText, { color: colors.tint }]}>
                  {isEditing ? "Save Profile" : "Edit Profile"}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Menu Items */}
            <View
              style={[styles.menuContainer, { backgroundColor: colors.card }]}
            >
              {menuItems.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.menuItem,
                    { borderBottomColor: colors.border },
                  ]}
                  onPress={item.onPress}
                >
                  <View style={styles.menuItemLeft}>
                    {item.icon}
                    <Text style={[styles.menuTitle, { color: colors.text }]}>
                      {item.title}
                    </Text>
                  </View>
                  <Text style={[styles.menuArrow, { color: colors.icon }]}>
                    ›
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Logout Button */}
            <TouchableOpacity
              style={[styles.logoutButton, { backgroundColor: colors.danger }]}
              onPress={handleLogout}
            >
              <Text style={styles.logoutButtonText}>Logout</Text>
            </TouchableOpacity>

            {/* App Version */}
            <Text style={[styles.versionText, { color: colors.text }]}>
              Version 1.0.0
            </Text>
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
  },
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    minHeight: 300,
  },
  userCard: {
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
    marginBottom: SPACING.xs,
    borderBottomWidth: 1,
    minWidth: 150,
    textAlign: "center",
  },
  userName: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: SPACING.xs,
  },
  userEmail: {
    fontSize: 14,
    marginBottom: SPACING.md,
  },
  editButton: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
  },
  editButtonText: {
    fontSize: 14,
    fontWeight: "600",
  },
  menuContainer: {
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
    marginBottom: SPACING.md,
  },
  guestSubtitle: {
    fontSize: 16,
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
