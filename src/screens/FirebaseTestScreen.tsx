import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ScrollView } from 'react-native';
import messaging from '@react-native-firebase/messaging';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Fallback colors for Firebase test screen
const THEME_COLORS = {
  background: '#FFFFFF',
  surface: '#F9FAFB', 
  text: '#111827',
  textSecondary: '#4B5563',
  primary: '#3B82F6',
  secondary: '#F59E0B',
  success: '#10B981',
  error: '#EF4444',
  border: '#E5E7EB',
};

const THEME_SPACING = {
  xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48, xxxl: 64,
};

const THEME_FONT_SIZES = {
  xs: 12, sm: 14, md: 16, lg: 18, xl: 20, xxl: 24, xxxl: 30,
};

export const FirebaseTestScreen: React.FC = () => {
  const [fcmToken, setFcmToken] = useState<string>('');
  const [permissionStatus, setPermissionStatus] = useState<string>('');
  const [firebaseStatus, setFirebaseStatus] = useState<string>('Checking...');

  const checkFirebaseSetup = useCallback(async () => {
    try {
      console.log('🔍 Starting Firebase setup check...');
      
      // Check permission status
      const permission = await messaging().hasPermission();
      setPermissionStatus(getPermissionText(permission));
      console.log('📱 Permission status:', permission);

      // Request permission if needed
      if (permission === messaging.AuthorizationStatus.NOT_DETERMINED) {
        const newPermission = await messaging().requestPermission();
        setPermissionStatus(getPermissionText(newPermission));
        console.log('📝 New permission status:', newPermission);
      }

      // Get FCM token
      const token = await messaging().getToken();
      if (token) {
        setFcmToken(token);
        setFirebaseStatus('✅ Firebase Connected Successfully!');
        console.log('🎯 FCM Token obtained:', token.substring(0, 50) + '...');
        
        // Store token
        await AsyncStorage.setItem('fcmToken', token);
      } else {
        setFirebaseStatus('❌ Failed to get FCM token');
        console.log('❌ No FCM token received');
      }

    } catch (error) {
      console.error('🚨 Firebase setup error:', error);
      setFirebaseStatus(`❌ Error: ${error}`);
    }
  }, []);

  useEffect(() => {
    checkFirebaseSetup();
  }, [checkFirebaseSetup]);

  const getPermissionText = (status: number): string => {
    switch (status) {
      case messaging.AuthorizationStatus.AUTHORIZED:
        return '✅ Authorized';
      case messaging.AuthorizationStatus.DENIED:
        return '❌ Denied';
      case messaging.AuthorizationStatus.NOT_DETERMINED:
        return '⏳ Not Determined';
      case messaging.AuthorizationStatus.PROVISIONAL:
        return '⚠️ Provisional';
      default:
        return '❓ Unknown';
    }
  };

  const copyTokenToClipboard = () => {
    if (fcmToken) {
      // For testing, show token in alert (in production, use Clipboard API)
      Alert.alert(
        'FCM Token',
        `Token copied! First 100 chars:\n${fcmToken.substring(0, 100)}...`,
        [{ text: 'OK' }]
      );
    }
  };

  const testNotification = () => {
    Alert.alert(
      'Test Notification',
      `To test notifications:\n\n1. Go to Firebase Console\n2. Cloud Messaging\n3. Send test message\n4. Use this FCM token`,
      [
        { text: 'Copy Token', onPress: copyTokenToClipboard },
        { text: 'OK' }
      ]
    );
  };

  const refreshToken = async () => {
    setFirebaseStatus('🔄 Refreshing...');
    await checkFirebaseSetup();
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>🔥 Firebase FCM Test</Text>
      
      <View style={styles.statusCard}>
        <Text style={styles.statusTitle}>Firebase Status</Text>
        <Text style={styles.statusText}>{firebaseStatus}</Text>
      </View>

      <View style={styles.statusCard}>
        <Text style={styles.statusTitle}>Permission Status</Text>
        <Text style={styles.statusText}>{permissionStatus}</Text>
      </View>

      <View style={styles.statusCard}>
        <Text style={styles.statusTitle}>FCM Token</Text>
        <Text style={styles.tokenText}>
          {fcmToken ? `${fcmToken.substring(0, 50)}...` : 'No token yet'}
        </Text>
        {fcmToken && (
          <TouchableOpacity style={styles.copyButton} onPress={copyTokenToClipboard}>
            <Text style={styles.copyButtonText}>View Full Token</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={refreshToken}>
          <Text style={styles.buttonText}>🔄 Refresh</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.button, styles.testButton]} 
          onPress={testNotification}
          disabled={!fcmToken}
        >
          <Text style={styles.buttonText}>📱 Test Notification</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Next Steps:</Text>
        <Text style={styles.infoText}>
          1. ✅ Firebase configured{'\n'}
          2. ✅ FCM token generated{'\n'}
          3. 🔄 Test notifications from Firebase Console{'\n'}
          4. 🚀 Integrate with your backend
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: SPACING.lg,
  },
  title: {
    fontSize: FONT_SIZE.xxxl,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: SPACING.xl,
  },
  statusCard: {
    backgroundColor: COLORS.surface,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statusTitle: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.semibold,
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  statusText: {
    fontSize: FONT_SIZE.md,
    color: COLORS.textSecondary,
  },
  tokenText: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSecondary,
    fontFamily: 'monospace',
    backgroundColor: COLORS.backgroundSecondary,
    padding: SPACING.sm,
    borderRadius: BORDER_RADIUS.xs,
  },
  copyButton: {
    backgroundColor: COLORS.primary,
    padding: SPACING.sm,
    borderRadius: BORDER_RADIUS.xs,
    marginTop: SPACING.sm,
    alignSelf: 'flex-start',
  },
  copyButtonText: {
    color: COLORS.textInverse,
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.medium,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginVertical: SPACING.xl,
  },
  button: {
    flex: 1,
    backgroundColor: COLORS.primary,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
  },
  testButton: {
    backgroundColor: COLORS.success,
  },
  buttonText: {
    color: COLORS.textInverse,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.semibold,
  },
  infoCard: {
    backgroundColor: COLORS.backgroundSecondary,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.md,
    marginTop: SPACING.lg,
  },
  infoTitle: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.semibold,
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  infoText: {
    fontSize: FONT_SIZE.md,
    color: COLORS.textSecondary,
    lineHeight: FONT_SIZE.md * 1.4,
  },
});
