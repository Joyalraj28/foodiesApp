import ForgotPasswordScreen from "@/app/screens/ForgotPasswordScreen";
import { RootStackParmList, TabParamList } from "@/constants/RootStackParmList";
import ScreenName from "@/constants/ScreenName";
import { CartContext, CartProvider } from "@/context/CartContext";
import { ThemeProvider, useTheme } from "@/context/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useContext, useEffect } from "react";
import { Alert, BackHandler, Platform } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import CartScreen from "./screens/CartScreen";
import CheckoutScreen from "./screens/CheckoutScreen";
import FoodListScreen from "./screens/FoodListScreen";
import HomeScreen from "./screens/HomeScreen";
import LoginScreen from "./screens/LoginScreen";
import OrderHistoryScreen from "./screens/OrderHistoryScreen";
import OrderSuccessScreen from "./screens/OrderSuccessScreen";
import ProfileScreenComponent from "./screens/ProfileScreen";
import SignUpScreen from "./screens/SignUpScreen";
const Stack = createNativeStackNavigator<RootStackParmList>();
const Tab = createBottomTabNavigator<TabParamList>();

// Home Tab Stack Navigator
/**
 * Navigator for the Home Tab.
 * Manages navigation between Categories (Home) and the Food List.
 */
function HomeTabNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={ScreenName.HomeScreen}
        component={HomeScreen}
        options={{ title: "Categories" }}
      />
      <Stack.Screen
        name={ScreenName.FoodListScreen}
        component={FoodListScreen}
        options={{ title: "Foods" }}
      />
    </Stack.Navigator>
  );
}

// Main Bottom Tab Navigator
/**
 * Root Layout Component
 *
 * The entry point for the application's navigation structure.
 * Sets up global providers (SafeArea, Theme, Cart) and the main stack navigator.
 * Also handles hardware back button behavior on Android.
 */
export default function RootLayout() {
  useEffect(() => {
    if (Platform.OS !== "android") return;

    const backAction = () => {
      Alert.alert("Exit App", "Do you want to exit?", [
        { text: "Cancel", style: "cancel" },
        { text: "Yes", onPress: () => BackHandler.exitApp() },
      ]);
      return true; // prevent default behavior
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    return () => backHandler.remove();
  }, []);

  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <RootLayoutNav />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

/**
 * Main Stack Navigator
 * Defines all the screens available in the app and their transition behavior.
 */
function RootLayoutNav() {
  return (
    <CartProvider>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name={ScreenName.MainTabs} component={MainTabs} />

        <Stack.Screen name={ScreenName.LoginScreen} component={LoginScreen} />

        <Stack.Screen name={ScreenName.SignUpScreen} component={SignUpScreen} />

        <Stack.Screen
          name={ScreenName.ForgotPassword}
          component={ForgotPasswordScreen}
        />

        <Stack.Screen
          name={ScreenName.CheckoutScreen}
          component={CheckoutScreen}
        />

        <Stack.Screen
          name={ScreenName.OrderSuccessScreen}
          component={OrderSuccessScreen}
          options={{ gestureEnabled: false, headerShown: false }}
        />

        <Stack.Screen
          name={ScreenName.OrderHistoryScreen}
          component={OrderHistoryScreen}
        />

        <Stack.Screen
          name={ScreenName.LegalContentScreen}
          component={require("./screens/LegalContentScreen").default}
          options={{ headerShown: true }}
        />

        <Stack.Screen
          name={ScreenName.SettingsScreen}
          component={require("./screens/SettingsScreen").default}
          options={{ title: "Settings", headerShown: true }}
        />
      </Stack.Navigator>
    </CartProvider>
  );
}

/**
 * Main Tab Navigator
 * Displays the bottom tab bar with access to Home, Cart, and Profile.
 * Shows a badge on the Cart icon if items exist.
 */
function MainTabs() {
  const { cart } = useContext(CartContext);
  const { colors } = useTheme();

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const badgeValue =
    cartCount > 99 ? "99+" : cartCount > 0 ? cartCount : undefined;

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.tint,
        tabBarInactiveTintColor: colors.tabIconDefault,
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: colors.border,
          paddingBottom: 15,
          paddingTop: 5,
          height: 70,
        },
        headerShown: false,
      }}
    >
      <Tab.Screen
        name={ScreenName.HomeTab}
        component={HomeTabNavigator}
        options={{
          tabBarLabel: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name={ScreenName.Cart}
        component={CartScreen}
        options={{
          tabBarLabel: "Cart",
          tabBarBadge: badgeValue,
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="cart" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name={ScreenName.ProfileScreen}
        component={ProfileScreenComponent}
        options={{
          tabBarLabel: "Profile",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
