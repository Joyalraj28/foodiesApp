import ForgotPasswordScreen from "@/app/screens/ForgotPasswordScreen";
import { RootStackParmList, TabParamList } from "@/constants/RootStackParmList";
import ScreenName from "@/constants/ScreenName";
import { COLORS } from "@/constants/theme";
import { CartContext, CartProvider } from "@/context/CartContext";
import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useContext } from "react";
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
function MainTabs() {
  const { cart } = useContext(CartContext);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const badgeValue =
    cartCount > 99 ? "99+" : cartCount > 0 ? cartCount : undefined;

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: COLORS.primary || "#007AFF",
        tabBarInactiveTintColor: COLORS.textSecondary || "#999",
        tabBarStyle: {
          backgroundColor: COLORS.card || "#FFFFFF",
          borderTopColor: COLORS.border || "#E0E0E0",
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

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <CartProvider>
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen name={ScreenName.MainTabs} component={MainTabs} />

          <Stack.Screen name={ScreenName.LoginScreen} component={LoginScreen} />

          <Stack.Screen
            name={ScreenName.SignUpScreen}
            component={SignUpScreen}
          />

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
        </Stack.Navigator>
      </CartProvider>
    </SafeAreaProvider>
  );
}
