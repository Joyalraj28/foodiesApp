# Foodies App 🍔🍕

A modern food ordering mobile application built with React Native and Expo. This app allows users to browse food items, add them to cart, place orders, and manage their profiles.

## Features

- **User Authentication**: Sign up, login, and forgot password functionality powered by Firebase.
- **Dark Mode**: Fully implemented dark/light theme toggle that persists across app restarts.
- **Food Browsing**: Browse a variety of food items organized by category.
- **Shopping Cart**: Real-time cart management (add, update quantity, remove).
- **Checkout & Orders**: Seamless checkout process with order history tracking.
- **Developer Mode**: A hidden setting to enable data seeding and debugging tools for developers.
- **Persistent Settings**: User preferences like Theme and Developer Mode are saved using `AsyncStorage`.

## Screenshots

|                  Home Screen                  |                   Food Details                    |
| :-------------------------------------------: | :-----------------------------------------------: |
| ![Home Screen](./assets/screenshots/home.png) | ![Food Details](./assets/screenshots/details.png) |
|              **Cart & Checkout**              |                 **Order History**                 |
|    ![Cart](./assets/screenshots/cart.png)     |    ![Orders](./assets/screenshots/orders.png)     |
|            **Profile & Settings**             |                   **Dark Mode**                   |
| ![Profile](./assets/screenshots/profile.png)  |  ![Dark Mode](./assets/screenshots/darkmode.png)  |

## Tech Stack & Libraries

### Core Framework

- **[React Native](https://reactnative.dev/)**: Mobile app framework.
- **[Expo](https://expo.dev/)** (SDK 51+): Platform for making universal native apps.
- **[TypeScript](https://www.typescriptlang.org/)**: Typed JavaScript for safer code.

### Navigation

- **[Expo Router](https://docs.expo.dev/router/introduction/)**: File-based routing (v6).
- **[@react-navigation/native-stack](https://reactnavigation.org/docs/native-stack-navigator)**: Native stack navigator.
- **[@react-navigation/bottom-tabs](https://reactnavigation.org/docs/bottom-tab-navigator)**: Bottom tab bar.

### Backend & Data

- **[Firebase](https://firebase.google.com/)**:
  - **Authentication**: User management.
  - **Firestore**: NoSQL database for products and orders.
- **[@react-native-async-storage/async-storage](https://react-native-async-storage.github.io/async-storage/)**: Local storage for user preferences.

### UI & Styling

- **[@expo/vector-icons](https://icons.expo.fyi/)**: Icon set (Ionicons).
- **[Context API](https://react.dev/reference/react/createContext)**: State management for Auth, Cart, and Theme.

## Project Structure

```
app/
├── (tabs)/              # Main tab-based navigation
├── screens/             # Core screen components
│   ├── HomeScreen.tsx   # Category selection
│   ├── FoodListScreen.tsx # Items per category
│   ├── CartScreen.tsx   # Shopping cart
│   ├── CheckoutScreen.tsx # Order placement
│   ├── ProfileScreen.tsx # User profile & dev tools
│   └── ...              # Auth and Legal screens
├── context/             # App-wide state (Auth, Cart, Theme)
├── hooks/               # Custom hooks for Firestore, Auth, and Orders
├── constants/           # Centralized theme and configuration
└── ...
```

## Getting Started

### Prerequisites

- **Node.js** (v18 or newer)
- **Expo Go** app installed on your physical device (Android/iOS) OR an Android Emulator / iOS Simulator.
- **Firebase Project**: You need a Firebase project with Auth (Email/Password) and Firestore enabled.

### Installation & Launch

1.  **Clone the repository:**

    ```bash
    git clone <repository-url>
    cd foodiesApp
    ```

2.  **Install Dependencies:**

    ```bash
    npm install
    ```

3.  **Setup Environment:**
    Create a `.env` file in the root directory and add your Firebase credentials:

    ```env
    EXPO_PUBLIC_FIREBASE_API_KEY=your_key
    EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain
    EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_id
    EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket
    EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_id
    EXPO_PUBLIC_FIREBASE_APP_ID=your_app_id
    ```

4.  **Launch the App:**
    ```bash
    npx expo start
    ```
    - Scan the QR code with Expo Go (Android) or Camera (iOS).
    - Press `a` to run on Android Emulator.
    - Press `i` to run on iOS Simulator.
    - Press `w` to run in Web Browser.

## Scripts

- `npm start`: Start the Expo development server.
- `npm run reset-project`: Reset to a fresh Expo project state (wipes data).
- `npm run lint`: Run ESLint to check for code quality issues.
- `npx tsc`: Check for TypeScript errors.

## Testing & Data Seeding

The app includes a built-in **Data Seeding** tool for developers.

1.  **Enable Developer Mode**: Go to **Profile -> Settings** and toggle **Developer Mode**.
2.  **Access Tools**: Return to the **Profile** screen. A "Developer Tools" section will appear.
3.  **Seed Data**: Tap **Seed All Data** to automatically populate Firestore with sample categories and food items.

## Contributing

1.  Fork the repository
2.  Create a feature branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

---

Built with ❤️ using Expo and React Native
