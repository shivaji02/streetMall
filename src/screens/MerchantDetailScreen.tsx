import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Dimensions,
  Image,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import { Text } from '../components/Text';
import { useRoute, useNavigation } from '@react-navigation/native';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList, Merchant, Coupon, Review } from '../types';
import { MerchantAPI } from '../api/merchantAPI';
import { CouponAPI } from '../api/couponAPI';
import { ReviewAPI } from '../api/reviewAPI';
import { useAppStore } from '../store/appStore';
import { colors, fontFamilies, spacing } from '../theme';
import { SCREEN_NAMES } from '../constants';

type Props = StackScreenProps<RootStackParamList, 'MerchantDetail'>;

const { width } = Dimensions.get('window');

const MerchantDetailScreen: React.FC<Props> = () => {
  const route = useRoute<Props['route']>();
  const navigation = useNavigation<Props['navigation']>();
  const { merchantId } = route.params;
  
  const [merchant, setMerchant] = useState<Merchant | null>(null);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [recentReviews, setRecentReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [imageError, setImageError] = useState(false);
  const { setError } = useAppStore();

  const loadMerchantData = useCallback(async () => {
    setLoading(true);
    try {
      // Load merchant details
      const merchantResponse = await MerchantAPI.getMerchantById(merchantId);
      if (merchantResponse.success && merchantResponse.data) {
        setMerchant(merchantResponse.data);
        console.log('Merchant loaded successfully:', merchantResponse.data.name);
      } else {
        console.log('Failed to load merchant, but continuing with available data');
      }

      // Load coupons for this merchant
      try {
        console.log('Loading coupons for merchant:', merchantId);
        const couponsResponse = await CouponAPI.getCoupons(merchantId, 3);
        console.log('Coupons response:', couponsResponse);
        if (couponsResponse.success) {
          console.log('Setting coupons:', couponsResponse.data.length, 'coupons');
          setCoupons(couponsResponse.data);
        } else {
          console.log('Coupon response failed:', couponsResponse.error);
        }
      } catch (couponError) {
        console.log('Failed to load coupons, continuing without them:', couponError);
      }

      // Load recent reviews
      try {
        const reviewsResponse = await ReviewAPI.getReviews(merchantId);
        if (reviewsResponse.success) {
          setRecentReviews(reviewsResponse.data.slice(0, 3)); // Take only first 3 reviews
        }
      } catch (reviewError) {
        console.log('Failed to load reviews, continuing without them');
      }

    } catch (err: any) {
      console.log('Error loading merchant data:', err);
      
      if (err?.isNetworkError || err?.code === 'NETWORK_ERROR') {
        setError('No internet connection. Some features may be limited.');
      } else if (err?.isTimeout) {
        setError('Server not responding. Some features may be limited.');
      } else {
        setError('Failed to load some merchant details.');
      }
    } finally {
      setLoading(false);
    }
  }, [merchantId, setError]);

  useEffect(() => {
    loadMerchantData();
  }, [loadMerchantData]);

  const handleCall = () => {
    if (merchant?.phone) {
      Linking.openURL(`tel:${merchant.phone}`);
    }
  };

  const handleWebsite = () => {
    if (merchant?.website) {
      Linking.openURL(merchant.website);
    }
  };

  const handleLocateMe = () => {
    if (merchant?.location) {
      const { latitude, longitude } = merchant.location;
      const url = `https://maps.apple.com/?q=${latitude},${longitude}`;
      Linking.openURL(url);
    }
  };

  const handleViewAllReviews = () => {
    if (merchant) {
      navigation.navigate(SCREEN_NAMES.REVIEWS, { merchantId: merchant.id });
    }
  };

  const handleViewAllCoupons = () => {
    if (merchant) {
      navigation.navigate(SCREEN_NAMES.COUPONS, { merchantId: merchant.id });
    }
  };

  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      const starColor = i <= rating ? '#FFD700' : colors.border;
      stars.push(
        <Text key={i} style={[styles.star, { color: starColor }]}>
          ★
        </Text>
      );
    }
    return stars;
  };

  const renderCouponCard = (coupon: Coupon) => (
    <View key={coupon.id} style={styles.couponCard}>
      <View style={styles.discountSection}>
        <Text style={styles.discountText}>{coupon.discountText}</Text>
      </View>
      <View style={styles.couponDetails}>
        <Text style={styles.couponTitle}>{coupon.title}</Text>
        <Text style={styles.couponDescription}>{coupon.description}</Text>
        <Text style={styles.expiryText}>Expires: {new Date(coupon.expiryDate).toLocaleDateString()}</Text>
        {coupon.promoCode && (
          <Text style={styles.promoCodeText}>Code: {coupon.promoCode}</Text>
        )}
      </View>
    </View>
  );

  const renderReviewCard = (review: Review) => (
    <View key={review.id} style={styles.reviewCard}>
      <View style={styles.reviewHeader}>
        <Text style={styles.reviewerName}>{review.userName}</Text>
        <View style={styles.reviewStars}>
          {renderStars(review.rating)}
        </View>
      </View>
      <Text style={styles.reviewComment}>{review.comment}</Text>
      <Text style={styles.reviewDate}>{new Date(review.timestamp).toLocaleDateString()}</Text>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  if (!merchant) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Merchant not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero Image Section */}
      <View style={styles.heroSection}>
        {!imageError ? (
          <FastImage
            source={{ 
              uri: merchant.imageUrl || merchant.image || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=250&fit=crop'
            }}
            style={styles.heroImage}
            resizeMode={FastImage.resizeMode.cover}
            onError={() => {
              console.log('FastImage failed, trying regular Image');
              setImageError(true);
            }}
          />
        ) : (
          <Image
            source={{ 
              uri: merchant.imageUrl || merchant.image || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=250&fit=crop'
            }}
            style={styles.heroImage}
            resizeMode="cover"
            onError={() => {
              console.log('Image loading failed completely');
            }}
          />
        )}
        <View style={styles.heroOverlay}>
          <Text style={styles.merchantName}>{merchant.name}</Text>
          <Text style={styles.merchantCategory}>{merchant.category}</Text>
        </View>
      </View>

      {/* Rating Section */}
      <View style={styles.ratingSection}>
        <View style={styles.stars}>
          {renderStars(Math.round(merchant.averageRating))}
        </View>
        <Text style={styles.ratingText}>
          {merchant.averageRating.toFixed(1)} ({merchant.totalReviews} reviews)
        </Text>
      </View>

      {/* Description Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <Text style={styles.description}>{merchant.description}</Text>
      </View>

      {/* Contact Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contact</Text>
        <Text style={styles.address}>{merchant.address}</Text>
        {merchant.phone && (
          <Text style={styles.phone}>📞 {merchant.phone}</Text>
        )}
      </View>

      {/* Action Buttons */}
      <View style={styles.actionButtonsRow}>
        <TouchableOpacity style={styles.actionButton} onPress={handleCall}>
          <Text style={styles.actionIcon}>📞</Text>
          <Text style={styles.actionText}>Call</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionButton} onPress={handleLocateMe}>
          <Text style={styles.actionIcon}>📍</Text>
          <Text style={styles.actionText}>Directions</Text>
        </TouchableOpacity>
        
        {merchant.website && (
          <TouchableOpacity style={styles.actionButton} onPress={handleWebsite}>
            <Text style={styles.actionIcon}>🌐</Text>
            <Text style={styles.actionText}>Website</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Coupons Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Available Coupons</Text>
          <TouchableOpacity onPress={handleViewAllCoupons}>
            <Text style={styles.viewAllText}>View All</Text>
          </TouchableOpacity>
        </View>
        {coupons.length > 0 ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.couponsScroll}>
            {coupons.map(renderCouponCard)}
          </ScrollView>
        ) : (
          <Text style={styles.noCouponsText}>No coupons available</Text>
        )}
      </View>

      {/* Reviews Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Reviews</Text>
          <TouchableOpacity onPress={handleViewAllReviews}>
            <Text style={styles.viewAllText}>View All</Text>
          </TouchableOpacity>
        </View>
        {recentReviews.length > 0 ? (
          recentReviews.map(renderReviewCard)
        ) : (
          <Text style={styles.noReviewsText}>No reviews yet</Text>
        )}
      </View>

      {/* Add Review Button */}
      <View style={styles.addReviewSection}>
        <TouchableOpacity 
          style={styles.addReviewButton} 
          onPress={() => navigation.navigate(SCREEN_NAMES.ADD_REVIEW, { merchantId: merchant.id })}
        >
          <Text style={styles.addReviewButtonText}>Write a Review</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: colors.textSecondary,
    fontFamily: fontFamilies.regular,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 16,
    color: colors.error,
    fontFamily: fontFamilies.regular,
  },
  heroSection: {
    position: 'relative',
    height: 250,
    backgroundColor: colors.border, // Fallback background color
  },
  heroImage: {
    width: width,
    height: 250,
    backgroundColor: colors.border, // Fallback background
  },
  heroOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.6)',
    padding: spacing.lg,
  },
  merchantName: {
    fontSize: 24,
    fontFamily: fontFamilies.bold,
    color: '#FFFFFF',
    marginBottom: spacing.xs,
    textShadowColor: 'rgba(0,0,0,0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  merchantCategory: {
    fontSize: 16,
    fontFamily: fontFamilies.regular,
    color: '#FFFFFF',
    textTransform: 'capitalize',
    opacity: 0.9,
    textShadowColor: 'rgba(0,0,0,0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  ratingSection: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  stars: {
    flexDirection: 'row',
    marginRight: spacing.sm,
  },
  star: {
    fontSize: 18,
    marginRight: 2,
  },
  ratingText: {
    fontSize: 16,
    fontFamily: fontFamilies.medium,
    color: colors.text,
  },
  section: {
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: fontFamilies.semibold,
    color: colors.text,
    marginBottom: spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  viewAllText: {
    fontSize: 14,
    fontFamily: fontFamilies.medium,
    color: colors.primary,
  },
  description: {
    fontSize: 16,
    fontFamily: fontFamilies.regular,
    color: colors.text,
    lineHeight: 24,
  },
  address: {
    fontSize: 16,
    fontFamily: fontFamilies.regular,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  phone: {
    fontSize: 16,
    fontFamily: fontFamilies.regular,
    color: colors.text,
  },
  actionButtonsRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    justifyContent: 'space-around',
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  actionButton: {
    alignItems: 'center',
    padding: spacing.md,
    minWidth: 80,
    borderRadius: 8,
    backgroundColor: colors.surface,
  },
  actionIcon: {
    fontSize: 24,
    marginBottom: spacing.xs,
  },
  actionText: {
    fontSize: 14,
    fontFamily: fontFamilies.medium,
    color: colors.text,
  },
  couponsScroll: {
    marginTop: spacing.sm,
  },
  couponCard: {
    width: 280,
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: spacing.md,
    marginRight: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  discountSection: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    padding: spacing.sm,
    marginRight: spacing.md,
    minWidth: 60,
    alignItems: 'center',
  },
  discountText: {
    fontSize: 16,
    fontFamily: fontFamilies.bold,
    color: '#FFFFFF',
  },
  couponDetails: {
    flex: 1,
  },
  couponTitle: {
    fontSize: 16,
    fontFamily: fontFamilies.semibold,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  couponDescription: {
    fontSize: 14,
    fontFamily: fontFamilies.regular,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  expiryText: {
    fontSize: 12,
    fontFamily: fontFamilies.regular,
    color: colors.textSecondary,
  },
  promoCodeText: {
    fontSize: 12,
    fontFamily: fontFamilies.semibold,
    color: colors.primary,
    marginTop: spacing.xs,
  },
  noCouponsText: {
    fontSize: 16,
    fontFamily: fontFamilies.regular,
    color: colors.textSecondary,
    textAlign: 'center',
    padding: spacing.lg,
  },
  reviewCard: {
    backgroundColor: colors.surface,
    borderRadius: 8,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  reviewerName: {
    fontSize: 16,
    fontFamily: fontFamilies.semibold,
    color: colors.text,
  },
  reviewStars: {
    flexDirection: 'row',
  },
  reviewComment: {
    fontSize: 14,
    fontFamily: fontFamilies.regular,
    color: colors.text,
    lineHeight: 20,
    marginBottom: spacing.sm,
  },
  reviewDate: {
    fontSize: 12,
    fontFamily: fontFamilies.regular,
    color: colors.textSecondary,
  },
  noReviewsText: {
    fontSize: 16,
    fontFamily: fontFamilies.regular,
    color: colors.textSecondary,
    textAlign: 'center',
    padding: spacing.lg,
  },
  addReviewSection: {
    padding: spacing.lg,
  },
  addReviewButton: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    borderRadius: 8,
    alignItems: 'center',
  },
  addReviewButtonText: {
    fontSize: 16,
    fontFamily: fontFamilies.semibold,
    color: '#FFFFFF',
  },
});

export default MerchantDetailScreen;
