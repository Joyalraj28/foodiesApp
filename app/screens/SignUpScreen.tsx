import { RootStackParmList } from "@/constants/RootStackParmList";
import ScreenName from "@/constants/ScreenName";
import { COLORS, RADIUS, SPACING } from "@/constants/theme";
import { useAuth } from "@/hooks/useAuth";
import { useFirestore } from "@/hooks/useFirestore";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type Props = NativeStackScreenProps<RootStackParmList, ScreenName.SignUpScreen>;

/**
 * Sign Up Screen Component
 *
 * Facilitates the registration of new users.
 *
 * Key Features:
 * - Collects user details: Name, Email, Password.
 * - Validates input fields (password matching, length).
 * - Creates a Firebase Authentication user.
 * - Creates a corresponding 'user' document in Firestore with additional profile data.
 * - Handles navigation to the Main Tab stack upon success.
 *
 * @param {Props} props - Navigation props.
 * @returns {JSX.Element} The rendered Sign Up screen.
 */
const SignUpScreen = ({ route, navigation }: Props) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const { signup, updateUserName } = useAuth(); // Auth hook for registration
  const { setDocument } = useFirestore(); // Firestore hook to save profile

  // Handle Account Creation
  /**
   * Handles the account creation process.
   *
   * 1. Validates form inputs.
   * 2. Calls `signup` from useAuth to create the Firebase Auth user.
   * 3. Updates the user's display name.
   * 4. Creates a user profile document in Firestore via `setDocument`.
   * 5. Navigates to the main app on success.
   */
  const handleSignUp = async () => {
    // Basic field validation
    if (!name || !email || !password || !confirmPassword) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Error", "Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    // Step 1: Create user account in Firebase Auth
    const result = await signup(email, password);

    if (result.success && result.user) {
      // Step 1.5: Set the user's display name
      await updateUserName(name);

      // Step 2: Save extra user profile data to Firestore
      const userProfile = {
        name,
        email,
        createdAt: new Date(),
        role: "user",
      };

      const dbResult = await setDocument("users", result.user.uid, userProfile);

      setLoading(false);

      if (dbResult.success) {
        Alert.alert("Success", "Account created successfully!", [
          {
            text: "OK",
            onPress: () => navigation.replace(ScreenName.MainTabs, {}),
          },
        ]);
      } else {
        // Even if DB save fails, user is logged in
        Alert.alert(
          "Warning",
          `Account created but profile save failed: ${
            dbResult.error || "Unknown error"
          }. Please update your profile later.`
        );
        navigation.replace(ScreenName.MainTabs, {});
      }
    } else {
      setLoading(false);
      Alert.alert("Sign Up Failed", result.error || "An error occurred");
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: COLORS.background }]}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>🍽️</Text>
          <Text style={[styles.title, { color: COLORS.text }]}>
            Create Account
          </Text>
          <Text style={[styles.subtitle, { color: COLORS.textSecondary }]}>
            Sign up to get started
          </Text>
        </View>

        {/* Sign Up Form */}
        <View style={[styles.formContainer, { backgroundColor: COLORS.card }]}>
          <View style={styles.inputContainer}>
            <Text style={[styles.label, { color: COLORS.text }]}>
              Full Name
            </Text>
            <TextInput
              style={[
                styles.input,
                { color: COLORS.text, borderColor: COLORS.border },
              ]}
              placeholder="Enter your name"
              placeholderTextColor={COLORS.textSecondary || "#999"}
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
              editable={!loading}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={[styles.label, { color: COLORS.text }]}>Email</Text>
            <TextInput
              style={[
                styles.input,
                { color: COLORS.text, borderColor: COLORS.border },
              ]}
              placeholder="Enter your email"
              placeholderTextColor={COLORS.textSecondary || "#999"}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              editable={!loading}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={[styles.label, { color: COLORS.text }]}>Password</Text>
            <TextInput
              style={[
                styles.input,
                { color: COLORS.text, borderColor: COLORS.border },
              ]}
              placeholder="Create a password (min 6 characters)"
              placeholderTextColor={COLORS.textSecondary || "#999"}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              editable={!loading}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={[styles.label, { color: COLORS.text }]}>
              Confirm Password
            </Text>
            <TextInput
              style={[
                styles.input,
                { color: COLORS.text, borderColor: COLORS.border },
              ]}
              placeholder="Re-enter your password"
              placeholderTextColor={COLORS.textSecondary || "#999"}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              editable={!loading}
            />
          </View>

          <TouchableOpacity
            style={[
              styles.signUpButton,
              loading && styles.signUpButtonDisabled,
              { backgroundColor: COLORS.primary },
            ]}
            onPress={handleSignUp}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.signUpButtonText}>Sign Up</Text>
            )}
          </TouchableOpacity>

          <View style={styles.loginContainer}>
            <Text style={[styles.loginText, { color: COLORS.textSecondary }]}>
              Already have an account?{" "}
            </Text>
            <TouchableOpacity
              onPress={() => navigation.navigate(ScreenName.LoginScreen, {})}
              disabled={loading}
            >
              <Text style={[styles.loginLink, { color: COLORS.primary }]}>
                Login
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default SignUpScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    flexGrow: 1,
    padding: SPACING.md,
    justifyContent: "center",
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: SPACING.xl || SPACING.md * 2,
  },
  logoText: {
    fontSize: 80,
    marginBottom: SPACING.md,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: SPACING.sm,
    color: COLORS.text || "#000",
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary || "#666",
  },
  formContainer: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  inputContainer: {
    marginBottom: SPACING.md,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: SPACING.sm,
    color: COLORS.text || "#000",
  },
  input: {
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.sm || 8,
    padding: SPACING.sm,
    fontSize: 16,
    borderWidth: 1,
    borderColor: COLORS.border || "#e0e0e0",
    color: COLORS.text || "#000",
  },
  signUpButton: {
    backgroundColor: COLORS.primary || "#007AFF",
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    alignItems: "center",
    marginTop: SPACING.sm,
    marginBottom: SPACING.md,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  signUpButtonDisabled: {
    opacity: 0.6,
  },
  signUpButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  loginContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  loginText: {
    fontSize: 14,
    color: COLORS.textSecondary || "#666",
  },
  loginLink: {
    fontSize: 14,
    color: COLORS.primary || "#007AFF",
    fontWeight: "600",
  },
});
