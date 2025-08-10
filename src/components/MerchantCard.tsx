import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Merchant } from '../types';
import { colors, fontSizes, spacing, borderRadius, elevation } from '../theme';

// Try to import FastImage, fallback to regular Image
let FastImage: any = null;
try {
  FastImage = require('react-native-fast-image').default;
} catch (error) {
  console.log('FastImage not available, using regular Image component');
}

interface MerchantCardProps {
  merchant: Merchant;
  onPress: (merchant: Merchant) => void;
}

export const MerchantCard: React.FC<MerchantCardProps> = ({ merchant, onPress }) => {
  const imageUri = merchant.image || (merchant.images && merchant.images[0]) || null;
  const [imageError, setImageError] = useState(false);
  
  console.log('🖼️ MerchantCard rendering:', merchant.name, 'Image URI:', imageUri);
  
  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(
          <Text key={i} style={[styles.star, { color: colors.secondary }]}>
            ★
          </Text>
        );
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(
          <Text key={i} style={[styles.star, { color: colors.secondary }]}>
            ☆
          </Text>
        );
      } else {
        stars.push(
          <Text key={i} style={[styles.star, { color: colors.muted }]}>
            ☆
          </Text>
        );
      }
    }
    return stars;
  };

  return (
    <TouchableOpacity 
      style={styles.card} 
      onPress={() => onPress(merchant)}
      activeOpacity={0.8}
    >
      {/* Merchant Image */}
      <View style={styles.imageContainer}>
        {imageUri && !imageError ? (
          FastImage ? (
            <FastImage
              source={{
                uri: imageUri,
                priority: FastImage.priority?.normal || 'normal',
              }}
              style={styles.image}
              resizeMode={FastImage.resizeMode?.cover || 'cover'}
              onError={(error: any) => {
                console.log('❌ FastImage failed to load:', imageUri, error);
                setImageError(true);
              }}
              onLoad={() => {
                console.log('✅ FastImage loaded successfully:', imageUri);
              }}
            />
          ) : (
            <Image
              source={{ uri: imageUri }}
              style={styles.image}
              resizeMode="cover"
              onError={(error) => {
                console.log('❌ Regular Image failed to load:', imageUri, error.nativeEvent.error);
                setImageError(true);
              }}
              onLoad={() => {
                console.log('✅ Regular Image loaded successfully:', imageUri);
              }}
            />
          )
        ) : (
          <View style={styles.imagePlaceholder}>
            <Text style={styles.imageText}>📷</Text>
            <Text style={styles.placeholderText}>No Image</Text>
          </View>
        )}
      </View>
      
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.name} numberOfLines={1}>
            {merchant.name}
          </Text>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>
              {merchant.category}
            </Text>
          </View>
        </View>
        
        <View style={styles.ratingContainer}>
          <View style={styles.stars}>
            {renderStars(merchant.averageRating)}
          </View>
          <Text style={styles.ratingText}>
            {merchant.averageRating.toFixed(1)}
          </Text>
          <Text style={styles.reviewCount}>
            ({merchant.totalReviews} reviews)
          </Text>
        </View>
        
        {merchant.address && (
          <Text style={styles.address} numberOfLines={2}>
            📍 {merchant.address}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.md,
    elevation: elevation.low,
    shadowColor: colors.text,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    overflow: 'hidden',
  },
  imageContainer: {
    height: 160,
    backgroundColor: colors.muted,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imagePlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.muted,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageText: {
    fontSize: 40,
    opacity: 0.5,
  },
  placeholderText: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  content: {
    padding: spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  name: {
    flex: 1,
    fontSize: fontSizes.lg,
    fontWeight: '700',
    color: colors.text,
    marginRight: spacing.sm,
  },
  categoryBadge: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.lg,
  },
  categoryText: {
    fontSize: fontSizes.xs,
    fontWeight: '500',
    color: colors.surface,
    textTransform: 'uppercase',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  stars: {
    flexDirection: 'row',
    marginRight: spacing.xs,
  },
  star: {
    fontSize: fontSizes.sm,
  },
  ratingText: {
    fontSize: fontSizes.sm,
    fontWeight: '600',
    color: colors.text,
    marginRight: spacing.xs,
  },
  reviewCount: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
  },
  address: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    lineHeight: 18,
  },
});
