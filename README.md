# Foodies App 🍔🍕

A modern food ordering mobile application built with React Native and Expo. This app allows users to browse food items, add them to cart, place orders, and manage their profiles.

## Features

- **User Authentication**: Sign up, login, and forgot password functionality
- **Food Browsing**: Browse food items by categories
- **Shopping Cart**: Add, remove, and manage cart items
- **Order Management**: Place orders, view order history, and track order status
- **User Profile**: Manage personal information and settings
- **Firebase Integration**: Real-time database and authentication

## Tech Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **Backend**: Firebase (Firestore, Authentication)
- **State Management**: React Context
- **Navigation**: Expo Router
- **Styling**: Custom theme with constants

## Project Structure

```
app/
├── _layout.tsx          # Root layout
├── components/          # Reusable components
├── screens/             # App screens
│   ├── HomeScreen.tsx
│   ├── FoodListScreen.tsx
│   ├── CartScreen.tsx
│   ├── CheckoutScreen.tsx
│   ├── OrderHistoryScreen.tsx
│   ├── ProfileScreen.tsx
│   ├── LoginScreen.tsx
│   ├── SignUpScreen.tsx
│   └── ForgotPasswordScreen.tsx
assets/                  # Images and static assets
components/              # Shared components
config/                  # Firebase configuration
constants/               # App constants, themes, types
context/                 # React contexts (Cart, Auth)
data/                    # Static data files
hooks/                   # Custom React hooks
```

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm or yarn
- Expo CLI
- Android Studio (for Android emulator) or Xcode (for iOS simulator)

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd foodiesApp
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Set up Firebase:

   ### Firebase Setup

   1. **Create a Firebase Project**:

      - Go to [Firebase Console](https://console.firebase.google.com/)
      - Click "Create a project" or "Add project"
      - Enter project name (e.g., "foodoesapp")
      - Enable Google Analytics if desired
      - Choose your Google account

   2. **Enable Authentication**:

      - In your Firebase project, go to "Authentication" in the left sidebar
      - Click "Get started"
      - Go to "Sign-in method" tab
      - Enable "Email/Password" provider
      - Optionally enable other providers like Google, Facebook, etc.

   3. **Set up Firestore Database**:

      - Go to "Firestore Database" in the left sidebar
      - Click "Create database"
      - Choose "Start in test mode" for development (you can change rules later)
      - Select a location for your database

   4. **Get Firebase Configuration**:

      - Go to "Project settings" (gear icon)
      - Scroll down to "Your apps" section
      - Click "Add app" and select the web icon (</>)
      - Register your app with a nickname
      - Copy the config object and paste it into your `.env` file as shown below

   5. **Configure Environment Variables**:
      - Create a `.env` file in the root directory
      - Add your Firebase config values:

4. Start the development server:

   ```bash
   npx expo start
   ```

5. Run on device/emulator:
   - Press `a` for Android
   - Press `i` for iOS
   - Scan QR code with Expo Go app

## Scripts

- `npm start` - Start the Expo development server
- `npm run reset-project` - Reset to a fresh Expo project
- `npm run android` - Run on Android emulator
- `npm run ios` - Run on iOS simulator
- `npm run web` - Run on web browser

## Environment Setup

Create a `.env` file in the root directory with your Firebase configuration:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=your_api_key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
EXPO_PUBLIC_FIREBASE_APP_ID=your_app_id
```

## Testing with Dummy Data

The app includes a data seeding feature to populate your Firestore database with sample food categories and items for testing purposes.

### How to Seed Dummy Data

1. **Start the App**: Run `npx expo start` and open the app
2. **Login/Sign Up**: Create an account or log in
3. **Navigate to Profile**: Go to the Profile screen from the bottom navigation
4. **Seed Data**: Look for the "Seed Data" button in the profile section
5. **Tap to Import**: Press the button to import sample categories and food items
6. **Confirmation**: You'll see an alert confirming the import was successful

The seeding process will add:

- Food categories (e.g., Pizza, Burgers, Desserts)
- Sample food items with prices, descriptions, and images
- All data is stored in your Firestore database

**Note**: This feature is intended for development/testing only. Remove or disable it in production builds.

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support, email support@foodiesapp.com or join our Discord community.

---

Built with ❤️ using Expo and React Native
