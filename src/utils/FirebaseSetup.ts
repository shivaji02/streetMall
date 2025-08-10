import { Platform } from 'react-native';
import firebase from '@react-native-firebase/app';
import messaging from '@react-native-firebase/messaging';

export class FirebaseSetup {
  static async initializeFirebase(): Promise<boolean> {
    try {
      console.log('🔥 Initializing Firebase...');
      
      // Check if Firebase is already initialized
      if (firebase.apps.length === 0) {
        console.log('📱 Firebase app not found, initializing...');
        // Firebase will be automatically initialized from config files
      } else {
        console.log('✅ Firebase app already initialized');
      }
      
      // Verify Firebase app is working
      const app = firebase.app();
      console.log('🏷️ Firebase app name:', app.name);
      console.log('⚙️ Firebase app options:', app.options);
      
      return true;
    } catch (error) {
      console.error('❌ Firebase initialization failed:', error);
      return false;
    }
  }

  static async checkFirebaseSetup(): Promise<boolean> {
    try {
      console.log('🔍 Checking Firebase setup...');
      
      // Initialize Firebase first
      const initialized = await this.initializeFirebase();
      if (!initialized) {
        throw new Error('Firebase initialization failed');
      }
      
      // Check if Firebase messaging is available
      const hasPermission = await messaging().hasPermission();
      console.log('📱 Firebase messaging available, permission status:', hasPermission);
      
      // Check permissions
      const permission = await messaging().hasPermission();
      console.log('🔐 Current permission status:', permission);
      
      if (permission === messaging.AuthorizationStatus.NOT_DETERMINED) {
        console.log('⚠️ Permissions not determined - requesting...');
        if (Platform.OS === 'ios') {
          const authStatus = await messaging().requestPermission();
          console.log('📝 Permission request result:', authStatus);
        }
      }
      
      return true;
    } catch (error) {
      console.error('❌ Firebase setup check failed:', error);
      return false;
    }
  }

  static async diagnoseFirebaseIssues(): Promise<void> {
    console.log('🩺 Running Firebase diagnostics...');
    
    try {
      // Check if google-services.json exists (Android)
      if (Platform.OS === 'android') {
        console.log('🤖 Android platform detected');
        console.log('📋 Please ensure google-services.json is placed in:');
        console.log('   android/app/google-services.json');
      }
      
      // Check if GoogleService-Info.plist exists (iOS)
      if (Platform.OS === 'ios') {
        console.log('🍎 iOS platform detected');
        console.log('📋 Please ensure GoogleService-Info.plist is added to your iOS project');
      }
      
      // Check messaging availability
      console.log('📡 Checking Firebase messaging service...');
      const permission = await messaging().hasPermission();
      console.log('� Current permission status:', permission);
      
      // Try to get a token
      console.log('🎫 Attempting to get FCM token...');
      const token = await messaging().getToken();
      
      if (token) {
        console.log('✅ FCM token obtained successfully!');
        console.log('🔑 Token preview:', `${token.substring(0, 50)}...`);
      } else {
        console.log('❌ Failed to get FCM token');
        console.log('💡 Possible issues:');
        console.log('   1. Firebase configuration files missing');
        console.log('   2. Network connectivity issues');
        console.log('   3. Google Play Services not available');
        console.log('   4. App not properly registered with Firebase');
      }
      
    } catch (error) {
      console.error('🚨 Firebase diagnostics failed:', error);
      
      if (error instanceof Error) {
        if (error.message.includes('No Firebase App')) {
          console.log('💡 Solution: Add Firebase configuration files');
        } else if (error.message.includes('network')) {
          console.log('💡 Solution: Check internet connection');
        } else if (error.message.includes('MISSING_INSTANCE')) {
          console.log('💡 Solution: Install Google Play Services on device/emulator');
        }
      }
    }
  }

  static getSetupInstructions(): void {
    console.log('📚 Firebase Setup Instructions:');
    console.log('');
    console.log('1. 🔧 Create a Firebase project at https://console.firebase.google.com');
    console.log('2. 📱 Add your Android/iOS app to the project');
    console.log('3. 📋 Download configuration files:');
    console.log('   - Android: google-services.json → android/app/');
    console.log('   - iOS: GoogleService-Info.plist → ios/YourApp/');
    console.log('4. 🔄 Rebuild your app after adding config files');
    console.log('5. 🧪 Test FCM token generation');
    console.log('');
    console.log('🔗 Detailed guide: https://rnfirebase.io/#installation');
  }
}
