import React, { useState } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { colors, fontSizes, spacing } from '../theme';

interface MerchantImageProps {
  imageUri: string | null;
  style?: any;
}

export const MerchantImage: React.FC<MerchantImageProps> = ({ imageUri, style }) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  console.log('🖼️ MerchantImage rendering with URI:', imageUri);

  if (!imageUri || imageError) {
    return (
      <View style={[styles.placeholder, style]}>
        <Text style={styles.placeholderIcon}>📷</Text>
        <Text style={styles.placeholderText}>No Image</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, style]}>
      <Image
        source={{ uri: imageUri }}
        style={styles.image}
        resizeMode="cover"
        onLoad={() => {
          console.log('✅ Image loaded successfully:', imageUri);
          setImageLoading(false);
        }}
        onError={(error) => {
          console.log('❌ Failed to load image:', imageUri, error.nativeEvent.error);
          setImageError(true);
          setImageLoading(false);
        }}
      />
      {imageLoading && (
        <View style={styles.loadingOverlay}>
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    backgroundColor: colors.muted,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderIcon: {
    fontSize: 40,
    opacity: 0.5,
  },
  placeholderText: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
  },
});
