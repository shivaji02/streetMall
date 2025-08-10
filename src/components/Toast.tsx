import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';
import { colors, fontFamilies, spacing } from '../theme';

interface ToastProps {
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  visible: boolean;
  onHide: () => void;
  duration?: number;
}

export const Toast: React.FC<ToastProps> = ({
  message,
  type,
  visible,
  onHide,
  duration = 3000,
}) => {
  const [fadeAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    if (visible) {
      Animated.sequence([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.delay(duration),
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start(() => {
        onHide();
      });
    }
  }, [visible, fadeAnim, duration, onHide]);

  const getToastStyle = () => {
    switch (type) {
      case 'success':
        return { backgroundColor: '#28a745' };
      case 'warning':
        return { backgroundColor: '#ffc107', color: '#000' };
      case 'error':
        return { backgroundColor: '#dc3545' };
      default:
        return { backgroundColor: colors.primary };
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'success':
        return '✅';
      case 'warning':
        return '⚠️';
      case 'error':
        return '❌';
      default:
        return 'ℹ️';
    }
  };

  if (!visible) return null;

  return (
    <Animated.View
      style={[
        styles.container,
        getToastStyle(),
        { opacity: fadeAnim },
      ]}
    >
      <Text style={styles.icon}>{getIcon()}</Text>
      <Text style={[styles.message, type === 'warning' && { color: '#000' }]}>
        {message}
      </Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 100,
    left: spacing.md,
    right: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 8,
    zIndex: 1000,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  icon: {
    fontSize: 16,
    marginRight: spacing.sm,
  },
  message: {
    flex: 1,
    fontSize: 14,
    fontFamily: fontFamilies.medium,
    color: '#FFFFFF',
  },
});
