import messaging from '@react-native-firebase/messaging';
import { Alert, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS, NOTIFICATION_TYPES } from '../constants';

class NotificationService {
  constructor() {
    this.initialize();
  }

  async initialize() {
    try {
      // Request permission (iOS)
      if (Platform.OS === 'ios') {
        const authStatus = await messaging().requestPermission();
        const enabled =
          authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
          authStatus === messaging.AuthorizationStatus.PROVISIONAL;

        if (!enabled) {
          console.log('Push notification permission denied');
          return;
        }
      }

      // Get FCM token with retry logic
      await this.getFCMTokenWithRetry();

      // Handle token refresh
      messaging().onTokenRefresh(async (token) => {
        console.log('FCM Token refreshed:', token);
        try {
          await AsyncStorage.setItem(STORAGE_KEYS.FCM_TOKEN, token);
          // You can also send the new token to your server here
          this.sendTokenToServer(token);
        } catch (error) {
          console.error('Error saving refreshed FCM token:', error);
        }
      });

      // Handle foreground messages
      messaging().onMessage(async (remoteMessage) => {
        console.log('Foreground message received:', remoteMessage);
        this.showLocalNotification(remoteMessage);
      });

      // Handle background messages
      messaging().setBackgroundMessageHandler(async (remoteMessage) => {
        console.log('Background message received:', remoteMessage);
      });

      // Handle notification tap when app is in background
      messaging().onNotificationOpenedApp((remoteMessage) => {
        console.log('Notification opened app from background:', remoteMessage);
        this.handleNotificationTap(remoteMessage);
      });

      // Handle notification tap when app is killed/closed
      messaging()
        .getInitialNotification()
        .then((remoteMessage) => {
          if (remoteMessage) {
            console.log('Notification opened app from killed state:', remoteMessage);
            this.handleNotificationTap(remoteMessage);
          }
        });
    } catch (error) {
      console.error('Error initializing notification service:', error);
    }
  }

  async getFCMTokenWithRetry(maxRetries: number = 3): Promise<string | null> {
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        console.log(`Attempting to get FCM token (attempt ${attempt}/${maxRetries})`);
        
        // Check if Firebase is available
        const isAvailable = await messaging().hasPermission();
        if (isAvailable === messaging.AuthorizationStatus.NOT_DETERMINED || 
            isAvailable === messaging.AuthorizationStatus.DENIED) {
          console.log('Firebase messaging not available or permission denied');
          return null;
        }

        const token = await messaging().getToken();
        if (token) {
          console.log('FCM Token obtained successfully:', token);
          await AsyncStorage.setItem(STORAGE_KEYS.FCM_TOKEN, token);
          
          // Send token to your server
          this.sendTokenToServer(token);
          
          return token;
        } else {
          console.log('No FCM token received');
        }
      } catch (error) {
        console.error(`Error getting FCM token (attempt ${attempt}):`, error);
        
        if (attempt < maxRetries) {
          console.log(`Retrying in 2 seconds...`);
          await new Promise<void>(resolve => setTimeout(resolve, 2000));
        }
      }
    }
    
    console.error('Failed to get FCM token after all retries');
    return null;
  }

  async sendTokenToServer(token: string) {
    try {
      // TODO: Send FCM token to your backend server
      // This is where you would typically make an API call to register the token
      console.log('TODO: Send FCM token to server:', token);
      
      // Example API call (uncomment and modify as needed):
      // const response = await fetch('YOUR_API_ENDPOINT/register-token', {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //     'Authorization': `Bearer ${await getAuthToken()}`, // Your auth token
      //   },
      //   body: JSON.stringify({
      //     fcmToken: token,
      //     platform: Platform.OS,
      //   }),
      // });
      
    } catch (error) {
      console.error('Error sending FCM token to server:', error);
    }
  }

  showLocalNotification(remoteMessage: any) {
    if (remoteMessage.notification) {
      const { title, body } = remoteMessage.notification;
      
      Alert.alert(
        title || 'StreetMall Notification',
        body || 'You have a new notification',
        [
          {
            text: 'Dismiss',
            style: 'cancel',
          },
          {
            text: 'View',
            onPress: () => this.handleNotificationTap(remoteMessage),
          },
        ],
        { cancelable: true }
      );
    }
  }

  handleNotificationTap(remoteMessage: any) {
    if (remoteMessage.data) {
      const { type, merchantId, reviewId } = remoteMessage.data;
      
      console.log('📱 Handling notification tap:', { type, merchantId, reviewId });
      
      // Simple navigation handling without dynamic imports
      switch (type) {
        case NOTIFICATION_TYPES.MERCHANT:
          if (merchantId) {
            console.log('🏪 Navigate to merchant:', merchantId);
            // Navigation will be handled by the app when it receives the notification
          }
          break;
        case NOTIFICATION_TYPES.REVIEW:
          if (merchantId) {
            console.log('⭐ Navigate to reviews:', merchantId);
          }
          break;
        case NOTIFICATION_TYPES.COUPON:
          if (merchantId) {
            console.log('🎫 Navigate to coupons:', merchantId);
          }
          break;
        default:
          console.log('📱 Unknown notification type:', type);
      }
    }
  }

  async getFCMToken(): Promise<string | null> {
    try {
      // First try to get from storage
      let token = await AsyncStorage.getItem(STORAGE_KEYS.FCM_TOKEN);
      
      if (!token) {
        console.log('No stored FCM token, attempting to get new one...');
        token = await this.getFCMTokenWithRetry();
      }
      
      return token;
    } catch (error) {
      console.error('Error getting stored FCM token:', error);
      return null;
    }
  }

  async refreshFCMToken(): Promise<string | null> {
    try {
      console.log('Manually refreshing FCM token...');
      await messaging().deleteToken();
      const newToken = await this.getFCMTokenWithRetry();
      return newToken;
    } catch (error) {
      console.error('Error refreshing FCM token:', error);
      return null;
    }
  }

  async subscribeToTopic(topic: string) {
    try {
      await messaging().subscribeToTopic(topic);
      console.log(`Subscribed to topic: ${topic}`);
    } catch (error) {
      console.error(`Error subscribing to topic ${topic}:`, error);
    }
  }

  async unsubscribeFromTopic(topic: string) {
    try {
      await messaging().unsubscribeFromTopic(topic);
      console.log(`Unsubscribed from topic: ${topic}`);
    } catch (error) {
      console.error(`Error unsubscribing from topic ${topic}:`, error);
    }
  }
}

export const notificationService = new NotificationService();
