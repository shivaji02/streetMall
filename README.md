# StreetMall - React Native AppA comprehensive merchant discovery and review platform built with React Native, featuring location-based services, user authentication, and merchant management.## 🚀 Features- **User Authentication**: OTP-based login system- **Merchant Discovery**: Location-based merchant search and listing- **Detailed Merchant Profiles**: Complete merchant information with reviews and coupons- **Review System**: User reviews and ratings for merchants- **Coupon Management**: Discover and manage merchant coupons- **Location Services**: GPS-based merchant discovery- **Modern UI**: Clean, responsive design with custom theme system## 📋 PrerequisitesBefore you begin, ensure you have the following installed:- **Node.js** (v16 or later)- **npm** or **yarn**- **React Native CLI**- **Android Studio** (for Android development)- **Xcode** (for iOS development - macOS only)- **JDK 11** (for Android development)## 🛠️ Setup Instructions### 1. Clone and Install Dependencies```bash# Navigate to project directorycd streetMall# Install dependenciesnpm install# ORyarn install```### 2. Environment SetupMake sure you have completed the [React Native Environment Setup](https://reactnative.dev/docs/set-up-your-environment) guide.### 3. Platform-specific Setup#### Android Setup1. Ensure Android Studio is installed with Android SDK2. Create an Android Virtual Device (AVD) or connect a physical device3. Enable USB Debugging on physical device (if using)#### iOS Setup (macOS only)1. Install Xcode from the App Store2. Install CocoaPods dependencies:```bash# Install bundler (first time only)bundle install# Install CocoaPods dependenciescd ios && bundle exec pod install && cd ..```### 4. ConfigurationThe app is currently configured with development mode enabled for testing:- **Authentication**: Mock OTP authentication (any 4-digit code works, except 0000, 1111, 2222)- **API Endpoints**: Fallback to sample data when APIs are unavailable- **Location Services**: Mock location data available## 🏃‍♂️ Running the App### Start Metro Bundler```bashnpm start# ORyarn start```### Run on Android```bashnpm run android# ORyarn android```### Run on iOS```bashnpm run ios# ORyarn ios```
## 📱 App Structure

```
src/
├── api/           # API service layers
├── assets/        # Images, icons, and static assets
├── components/    # Reusable UI components
├── constants/     # App constants and configuration
├── hooks/         # Custom React hooks
├── navigation/    # Navigation configuration
├── screens/       # App screens/pages
├── store/         # State management (Zustand)
├── theme/         # Design system and theming
├── types/         # TypeScript type definitions
└── utils/         # Utility functions and helpers
```

## 🔧 Development Mode

The app is currently running in development mode with:

- **Mock Authentication**: Test login without real OTP
- **Sample Data**: Fallback merchant, review, and coupon data
- **Error Handling**: Graceful fallbacks for API failures

To switch to production mode, update the `DEV_MODE` constants in:
- `src/api/authAPI.ts`
- `src/api/merchantAPI.ts` 
- `src/api/reviewAPI.ts`
- `src/api/couponAPI.ts`

## 🧪 Testing

```bash
# Run tests
npm test
# OR
yarn test
```

## 📦 Build for Production

### Android

```bash
# Generate release APK
cd android && ./gradlew assembleRelease
```

### iOS

1. Open `ios/StreetMall.xcworkspace` in Xcode
2. Select your signing team and certificates
3. Build for release (Product → Archive)

## 🛠️ Tech Stack

- **React Native** - Cross-platform mobile framework
- **TypeScript** - Type-safe JavaScript
- **React Navigation** - Navigation library
- **Zustand** - State management
- **Axios** - HTTP client
- **AsyncStorage** - Local storage
- **React Native Maps** - Maps integration
- **React Native Fast Image** - Optimized image loading

## 📚 API Documentation

API documentation is available in `API_DOCUMENTATION.md`.

## 🐛 Troubleshooting

### Common Issues

1. **Metro bundler issues**: Clear cache with `npm start -- --reset-cache`
2. **Android build failures**: Clean and rebuild with `cd android && ./gradlew clean && cd ..`
3. **iOS build failures**: Clean derived data in Xcode and reinstall pods
4. **Location permissions**: Ensure location permissions are granted on device/simulator

### Development Tips

- Use Chrome DevTools for debugging
- Enable Fast Refresh for faster development
- Check React Native logs with `npx react-native log-android` or `npx react-native log-ios`

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request
