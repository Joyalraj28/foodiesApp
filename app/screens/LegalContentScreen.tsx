import { RootStackParmList } from "@/constants/RootStackParmList";
import { RADIUS, SPACING } from "@/constants/theme";
import { useTheme } from "@/context/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React, { useState } from "react";
import {
  LayoutAnimation,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  UIManager,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Enable LayoutAnimation on Android for smooth accordion effects
if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

// FAQ Data for the Help section
const FAQ_DATA = [
  {
    question: "How do I track my order?",
    answer:
      "You can track your order in real-time by going to the 'Order History' section in your profile.",
  },
  {
    question: "What payment methods are accepted?",
    answer: "Currently, we accept cash on delivery and simulate card payments.",
  },
  {
    question: "Can I cancel my order?",
    answer:
      "Orders can be cancelled within 5 minutes of placement directly from the app.",
  },
];

/**
 * LEGAL CONTENT SCREEN
 *
 * This screen displays two types of content:
 * 1. "About" - Information about the app, version, and social links.
 * 2. "Help" - Frequently Asked Questions (FAQ) with accordion style.
 */
export default function LegalContentScreen({
  route,
  navigation,
}: NativeStackScreenProps<RootStackParmList, "LegalContent">) {
  const { type } = route.params; // 'about' or 'help'
  const { colors, isDark } = useTheme(); // Dynamic theme colors
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const title = type === "about" ? "About Foodies" : "Help & Support";

  // Toggle FAQ accordion
  const toggleExpand = (index: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  // UI for "About" type
  const renderAboutContent = () => (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={styles.logoSection}>
        <View style={[styles.logoCircle, { backgroundColor: colors.tint }]}>
          <Ionicons name="fast-food" size={40} color="white" />
        </View>
        <Text style={[styles.appName, { color: colors.text }]}>
          Foodies App
        </Text>
        <Text style={[styles.appVersion, { color: colors.tabIconDefault }]}>
          Version 1.0.2
        </Text>
      </View>

      <View style={[styles.card, { backgroundColor: colors.card }]}>
        <Text style={[styles.cardTitle, { color: colors.text }]}>
          Our Mission
        </Text>
        <Text style={[styles.cardText, { color: colors.text }]}>
          Connecting you with your favorite local restaurants with speed and
          care. Fresh food, delivered fast, right to your doorstep.
        </Text>
      </View>

      <View style={[styles.card, { backgroundColor: colors.card }]}>
        <Text style={[styles.cardTitle, { color: colors.text }]}>
          Follow Us
        </Text>
        <View style={styles.socialRow}>
          <SocialButton
            icon="logo-instagram"
            color="#E1306C"
            label="Insta"
            colors={colors}
            isDark={isDark}
          />
          <SocialButton
            icon="logo-facebook"
            color="#4267B2"
            label="FB"
            colors={colors}
            isDark={isDark}
          />
          <SocialButton
            icon="logo-twitter"
            color="#1DA1F2"
            label="Twitter"
            colors={colors}
            isDark={isDark}
          />
        </View>
      </View>
    </ScrollView>
  );

  // UI for "Help" type
  const renderHelpContent = () => (
    <ScrollView showsVerticalScrollIndicator={false}>
      <Text style={[styles.sectionTitle, { color: colors.text }]}>FAQs</Text>
      {FAQ_DATA.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={[styles.faqCard, { backgroundColor: colors.card }]}
          onPress={() => toggleExpand(index)}
        >
          <View style={styles.faqHeader}>
            <Text style={[styles.faqQuestion, { color: colors.text }]}>
              {item.question}
            </Text>
            <Ionicons
              name={expandedIndex === index ? "chevron-up" : "chevron-down"}
              size={20}
              color={colors.tabIconDefault}
            />
          </View>
          {expandedIndex === index && (
            <Text
              style={[styles.faqAnswer, { color: colors.text, opacity: 0.7 }]}
            >
              {item.answer}
            </Text>
          )}
        </TouchableOpacity>
      ))}

      <TouchableOpacity
        style={[styles.contactBtn, { backgroundColor: colors.tint }]}
      >
        <Text style={styles.contactBtnText}>Contact Support</Text>
      </TouchableOpacity>
    </ScrollView>
  );

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
      edges={["top"]}
    >
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>
          {title}
        </Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.content}>
        {type === "about" ? renderAboutContent() : renderHelpContent()}
      </View>
    </SafeAreaView>
  );
}

// Small Social Button Component
const SocialButton = ({ icon, color, label, colors, isDark }: any) => (
  <TouchableOpacity style={styles.socialBtn}>
    <View
      style={[
        styles.socialIconBg,
        { backgroundColor: isDark ? "#333" : "#f5f5f5" },
      ]}
    >
      <Ionicons name={icon} size={24} color={color} />
    </View>
    <Text style={[styles.socialLabel, { color: colors.text }]}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
  },
  headerTitle: { fontSize: 18, fontWeight: "700" },
  content: { flex: 1, padding: SPACING.md },
  logoSection: { alignItems: "center", marginVertical: SPACING.xl },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: SPACING.md,
  },
  appName: { fontSize: 24, fontWeight: "800", marginBottom: 4 },
  appVersion: { fontSize: 14 },
  card: {
    borderRadius: RADIUS.md,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    elevation: 2,
  },
  cardTitle: { fontSize: 18, fontWeight: "700", marginBottom: SPACING.sm },
  cardText: { fontSize: 14, lineHeight: 22 },
  socialRow: { flexDirection: "row", justifyContent: "space-around" },
  socialBtn: { alignItems: "center" },
  socialIconBg: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 6,
  },
  socialLabel: { fontSize: 12 },
  sectionTitle: { fontSize: 20, fontWeight: "bold", marginBottom: SPACING.md },
  faqCard: {
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
  },
  faqHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  faqQuestion: {
    fontSize: 15,
    fontWeight: "600",
    flex: 1,
    marginRight: SPACING.md,
  },
  faqAnswer: { marginTop: SPACING.sm, fontSize: 14, lineHeight: 20 },
  contactBtn: {
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    alignItems: "center",
    marginTop: SPACING.xl,
  },
  contactBtnText: { color: "white", fontSize: 16, fontWeight: "700" },
});
