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

## Tech Stack

- **Framework**: React Native with Expo (SDK 51+)
- **Language**: TypeScript for better developer experience.
- **Backend**: Firebase (Firestore for data, Auth for users).
- **State Management**: React Context (Auth, Cart, Theme).
- **Navigation**: Native Stack and Bottom Tabs integration.
- **Styling**: Dynamic theme-based styling with centralized constants.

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

- Node.js (v18+)
- Expo Go app on your phone or an Emulator (Android/iOS)
- Firebase Project (Configured in `.env`)

### Installation & Launch

1. **Install Dependencies**: `npm install`
2. **Setup Environment**: Create a `.env` file from the template provided below.
3. **Launch Project**: `npx expo start`

## Scripts

- `npm start` - Start the Expo development server
- `npm run reset-project` - Reset to a fresh Expo project
- `npm run android` - Run on Android emulator
- `npm run ios` - Run on iOS simulator
- `npm run web` - Run on web browser

## Configuration (.env)

Create a `.env` file in the root directory:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=your_key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_id
EXPO_PUBLIC_FIREBASE_APP_ID=your_app_id
```

## Testing & Data Seeding

The app includes a robust data seeding tool to help you get started quickly.

1. **Enable Developer Mode**: Go to **Profile -> Settings** and toggle **Developer Mode**.
2. **Import Data**: Return to the **Profile** screen. A new "Developer Tools" section will appear.
3. **Seed Database**: Tap **Seed All Data** to populate Firestore with sample categories and food items.

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

Built with ❤️ using Expo and React Native
