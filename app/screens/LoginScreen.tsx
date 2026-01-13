import { RootStackParmList } from "@/constants/RootStackParmList";
import ScreenName from "@/constants/ScreenName";
import { COLORS, RADIUS, SPACING } from "@/constants/theme";
import { useAuth } from "@/hooks/useAuth";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// Parameter types
type Props = NativeStackScreenProps<RootStackParmList, "Login">;

/**
 * Login screen:
 * - Email and password inputs
 * - Firebase authentication
 * - Navigate to home after login
 */
/**
 * LOGIN SCREEN
 *
 * Allows existing users to sign in with email and password.
 * Includes "Forgot Password" functionality and a link to the Sign Up screen.
 */
const LoginScreen = ({ route, navigation }: Props) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { login, resetPassword } = useAuth(); // Auth hook for sign-in

  // Handle Login button press
  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter email and password");
      return;
    }

    setLoading(true);
    const result = await login(email, password);
    setLoading(false);

    if (result.success) {
      // Navigate to Home screen on success
      navigation.replace(ScreenName.MainTabs, {});
    } else {
      Alert.alert("Login Failed", result.error || "An error occurred");
    }
  };

  const handleSignUp = () => {
    navigation.navigate(ScreenName.SignUpScreen, {});
  };

  // Trigger password reset email
  const handleForgotPassword = async () => {
    if (!email) {
      Alert.alert("Error", "Please enter your email address");
      return;
    }

    setLoading(true);
    const result = await resetPassword(email);
    setLoading(false);

    if (result.success) {
      Alert.alert("Success", "Password reset email sent! Check your inbox.");
    } else {
      Alert.alert("Error", result.error || "Failed to send reset email");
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
        {/* Logo and Welcome Text */}
        <View style={styles.logoContainer}>
          <Image
            source={require("../../assets/images/icon.png")}
            style={styles.logoImage}
            resizeMode="contain"
          />
          <Text style={[styles.title, { color: COLORS.text }]}>
            Welcome Back !!!
          </Text>
          <Text style={[styles.subtitle, { color: COLORS.textSecondary }]}>
            Sign in to continue
          </Text>
        </View>

        {/* Login Form */}
        <View style={[styles.formContainer, { backgroundColor: COLORS.card }]}>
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
              placeholder="Enter your password"
              placeholderTextColor={COLORS.textSecondary || "#999"}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              editable={!loading}
            />
          </View>

          {/* Forgot Password Link */}
          <TouchableOpacity
            style={styles.forgotPassword}
            onPress={() => navigation.navigate(ScreenName.ForgotPassword, {})}
            disabled={loading}
          >
            <Text
              style={[styles.forgotPasswordText, { color: COLORS.primary }]}
            >
              Forgot Password?
            </Text>
          </TouchableOpacity>

          {/* Login Button */}
          <TouchableOpacity
            style={[
              styles.loginButton,
              loading && styles.loginButtonDisabled,
              { backgroundColor: COLORS.primary },
            ]}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.loginButtonText}>Login</Text>
            )}
          </TouchableOpacity>

          {/* Sign Up Link */}
          <View style={styles.signupContainer}>
            <Text style={[styles.signupText, { color: COLORS.textSecondary }]}>
              Don't have an account?{" "}
            </Text>
            <TouchableOpacity onPress={handleSignUp} disabled={loading}>
              <Text style={[styles.signupLink, { color: COLORS.primary }]}>
                Sign Up
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default LoginScreen;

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
    marginTop: 60,
    marginBottom: 40,
  },
  logoImage: {
    width: 120,
    height: 120,
    marginBottom: 20,
  },
  logoText: {
    fontSize: 60,
    marginBottom: 10,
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
  forgotPassword: {
    alignSelf: "flex-end",
    marginBottom: SPACING.md,
  },
  forgotPasswordText: {
    color: COLORS.primary || "#007AFF",
    fontSize: 14,
    fontWeight: "500",
  },
  loginButton: {
    backgroundColor: COLORS.primary || "#007AFF",
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    alignItems: "center",
    marginBottom: SPACING.md,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  loginButtonDisabled: {
    opacity: 0.6,
  },
  loginButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  signupContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  signupText: {
    fontSize: 14,
    color: COLORS.textSecondary || "#666",
  },
  signupLink: {
    fontSize: 14,
    color: COLORS.primary || "#007AFF",
    fontWeight: "600",
  },
});
