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
import { SafeAreaView } from "react-native-safe-area-context";

type Props = NativeStackScreenProps<RootStackParmList, "ForgotPassword">;

/**
 * FORGOT PASSWORD SCREEN
 *
 * Allows users to request a password reset email from Firebase Auth.
 * Practical for users who lose access to their accounts.
 */
const ForgotPasswordScreen = ({ route, navigation }: Props) => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const { resetPassword } = useAuth(); // Auth hook for password reset

  // Trigger reset email
  const handleResetPassword = async () => {
    if (!email) {
      Alert.alert("Error", "Please enter your email address");
      return;
    }

    setLoading(true);
    const result = await resetPassword(email);
    setLoading(false);

    if (result.success) {
      Alert.alert("Success", "Password reset email sent! Check your inbox.", [
        {
          text: "OK",
          onPress: () => navigation.goBack(), // Go back to Login on success
        },
      ]);
    } else {
      Alert.alert("Error", result.error || "Failed to send reset email");
    }
  };

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: COLORS.background }]}
    >
      {/* Header with simple Back checkmark/arrow */}
      <View
        style={[styles.headerContainer, { backgroundColor: COLORS.background }]}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={[styles.backButtonText, { color: COLORS.primary }]}>
            ←
          </Text>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* Visual Header */}
          <View style={styles.logoContainer}>
            <Image
              source={require("../../assets/images/icon.png")}
              style={styles.logoImage}
            />
            <Text style={[styles.title, { color: COLORS.text }]}>
              Forgot Password?
            </Text>
            <Text style={[styles.subtitle, { color: COLORS.textSecondary }]}>
              Enter your email and we'll send you a link to reset your password.
            </Text>
          </View>

          {/* Reset Request Form */}
          <View
            style={[styles.formContainer, { backgroundColor: COLORS.card }]}
          >
            <View style={styles.inputContainer}>
              <Text style={[styles.label, { color: COLORS.text }]}>
                Email Address
              </Text>
              <TextInput
                style={[
                  styles.input,
                  {
                    color: COLORS.text,
                    borderColor: COLORS.border,
                    backgroundColor: COLORS.background,
                  },
                ]}
                placeholder="Enter your registered email"
                placeholderTextColor={COLORS.textSecondary || "#999"}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                editable={!loading}
              />
            </View>

            <TouchableOpacity
              style={[
                styles.resetButton,
                loading && styles.resetButtonDisabled,
                { backgroundColor: COLORS.primary },
              ]}
              onPress={handleResetPassword}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.resetButtonText}>Send Reset Link</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.loginLinkContainer}
              onPress={() => navigation.navigate(ScreenName.LoginScreen, {})}
              disabled={loading}
            >
              <Text style={[styles.loginLinkText, { color: COLORS.primary }]}>
                Back to Login
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ForgotPasswordScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: SPACING.md,
    justifyContent: "center",
  },
  headerContainer: {
    paddingHorizontal: SPACING.sm,
    paddingTop: SPACING.sm,
    backgroundColor: COLORS.background,
    zIndex: 10,
  },
  backButton: {
    padding: SPACING.sm,
    width: 44,
    height: 44,
    justifyContent: "center",
  },
  backButtonText: {
    fontSize: 28,
    color: COLORS.primary,
    fontWeight: "600",
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: SPACING.xl,
    marginTop: SPACING.md,
  },
  logoImage: {
    width: 100,
    height: 100,
    resizeMode: "contain",
    marginBottom: SPACING.md,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: SPACING.sm,
    color: COLORS.text || "#000",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary || "#666",
    textAlign: "center",
    paddingHorizontal: SPACING.lg,
    lineHeight: 22,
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
    marginBottom: SPACING.lg,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: SPACING.sm,
    color: COLORS.text || "#000",
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: RADIUS.sm || 8,
    paddingHorizontal: SPACING.md,
    fontSize: 16,
    borderWidth: 1,
    borderColor: COLORS.border || "#e0e0e0",
    color: COLORS.text || "#000",
    height: 50,
  },
  resetButton: {
    backgroundColor: COLORS.primary || "#007AFF",
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    alignItems: "center",
    marginBottom: SPACING.md,
    height: 60,
    justifyContent: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  resetButtonDisabled: {
    opacity: 0.6,
  },
  resetButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  loginLinkContainer: {
    alignItems: "center",
    marginTop: SPACING.sm,
  },
  loginLinkText: {
    color: COLORS.primary || "#007AFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
