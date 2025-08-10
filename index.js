/**
 * @format
 */

import { AppRegistry } from 'react-native';
import firebase from '@react-native-firebase/app';
import messaging from '@react-native-firebase/messaging';
import App from './App';
import { name as appName } from './app.json';

// Initialize Firebase app first
console.log('🔥 Firebase initialization status:', firebase.apps.length > 0 ? 'Initialized' : 'Not initialized');

// Background Message Handler for FCM
messaging().setBackgroundMessageHandler(async (remoteMessage) => {
  console.log('📱 Background FCM message received:', JSON.stringify(remoteMessage, null, 2));
  
  // Extract notification data
  const { notification, data } = remoteMessage;
  
  if (notification) {
    console.log('📢 Background notification:', {
      title: notification.title,
      body: notification.body,
    });
  }
  
  if (data) {
    console.log('📦 Background data payload:', data);
    
    // Handle different notification types
    switch (data.type) {
      case 'merchant':
        console.log('🏪 Merchant notification in background');
        break;
      case 'coupon':
        console.log('🎫 Coupon notification in background');
        break;
      case 'review':
        console.log('⭐ Review notification in background');
        break;
      default:
        console.log('📨 Generic notification in background');
    }
  }
});

AppRegistry.registerComponent(appName, () => App);
