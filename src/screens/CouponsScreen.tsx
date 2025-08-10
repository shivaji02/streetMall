import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  RefreshControl,
} from 'react-native';
import { Text } from '../components/Text';
import { useRoute } from '@react-navigation/native';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList, Coupon } from '../types';
import { CouponAPI } from '../api/couponAPI';
import { colors, fontFamilies, spacing } from '../theme';

type Props = StackScreenProps<RootStackParamList, 'Coupons'>;

const CouponsScreen: React.FC<Props> = () => {
  const route = useRoute<Props['route']>();
  const { merchantId } = route.params;
  
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadCoupons = useCallback(async () => {
    try {
      const response = await CouponAPI.getCoupons(merchantId);
      if (response.success) {
        setCoupons(response.data);
      } else {
        Alert.alert('Error', 'Failed to load coupons');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to load coupons');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [merchantId]);

  useEffect(() => {
    loadCoupons();
  }, [loadCoupons]);

  const handleRefresh = () => {
    setRefreshing(true);
    loadCoupons();
  };

  const handleClaimCoupon = (coupon: Coupon) => {
    Alert.alert(
      'Claim Coupon',
      `Do you want to claim the "${coupon.title}" coupon?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Claim', 
          onPress: () => {
            Alert.alert('Success', `Coupon "${coupon.title}" has been claimed!`);
          }
        }
      ]
    );
  };

  const isExpired = (expiryDate: string) => {
    return new Date(expiryDate) < new Date();
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const renderCouponCard = (coupon: Coupon) => {
    const expired = isExpired(coupon.expiryDate);
    
    return (
      <View key={coupon.id} style={[styles.couponCard, expired && styles.expiredCard]}>
        {/* Discount Badge */}
        <View style={[styles.discountBadge, expired && styles.expiredBadge]}>
          <Text style={[styles.discountText, expired && styles.expiredText]}>
            {coupon.discountText}
          </Text>
        </View>

        {/* Coupon Details */}
        <View style={styles.couponDetails}>
          <Text style={[styles.couponTitle, expired && styles.expiredTitle]}>
            {coupon.title}
          </Text>
          <Text style={[styles.couponDescription, expired && styles.expiredDescription]}>
            {coupon.description}
          </Text>
          
          {coupon.promoCode && (
            <Text style={[styles.promoCode, expired && styles.expiredText]}>
              Code: {coupon.promoCode}
            </Text>
          )}
          
          <View style={styles.couponFooter}>
            <View style={styles.expirySection}>
              <Text style={[styles.expiryLabel, expired && styles.expiredText]}>
                {expired ? 'Expired on:' : 'Valid until:'}
              </Text>
              <Text style={[styles.expiryDate, expired && styles.expiredText]}>
                {formatDate(coupon.expiryDate)}
              </Text>
            </View>
            
            {!expired && (
              <TouchableOpacity 
                style={styles.claimButton}
                onPress={() => handleClaimCoupon(coupon)}
              >
                <Text style={styles.claimButtonText}>Claim</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Dotted Border Effect */}
        <View style={styles.dottedBorder} />
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading coupons...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        {coupons.length > 0 ? (
          <>
            <Text style={styles.headerText}>Available Coupons</Text>
            {coupons.map(renderCouponCard)}
          </>
        ) : (
          <View style={styles.emptyCouponsContainer}>
            <Text style={styles.emptyCouponsIcon}>🎟️</Text>
            <Text style={styles.emptyCouponsTitle}>No Coupons Available</Text>
            <Text style={styles.emptyCouponsDescription}>
              Check back later for exciting offers and discounts!
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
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
    fontFamily: fontFamilies.regular,
    color: colors.textSecondary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
  },
  headerText: {
    fontSize: 24,
    fontFamily: fontFamilies.bold,
    color: colors.text,
    marginBottom: spacing.lg,
    textAlign: 'center',
  },
  couponCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: spacing.lg,
    flexDirection: 'row',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    borderWidth: 2,
    borderColor: colors.primary,
    borderStyle: 'dashed',
  },
  expiredCard: {
    backgroundColor: '#F5F5F5',
    borderColor: colors.border,
  },
  discountBadge: {
    backgroundColor: colors.primary,
    width: 100,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.md,
  },
  expiredBadge: {
    backgroundColor: colors.textSecondary,
  },
  discountText: {
    fontSize: 28,
    fontFamily: fontFamilies.bold,
    color: '#FFFFFF',
  },
  offText: {
    fontSize: 16,
    fontFamily: fontFamilies.semibold,
    color: '#FFFFFF',
  },
  expiredText: {
    color: '#CCCCCC',
  },
  couponDetails: {
    flex: 1,
    padding: spacing.lg,
    justifyContent: 'space-between',
  },
  couponTitle: {
    fontSize: 18,
    fontFamily: fontFamilies.bold,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  expiredTitle: {
    color: colors.textSecondary,
  },
  couponDescription: {
    fontSize: 14,
    fontFamily: fontFamilies.regular,
    color: colors.textSecondary,
    lineHeight: 20,
    marginBottom: spacing.md,
  },
  promoCode: {
    fontSize: 13,
    color: colors.primary,
    fontFamily: fontFamilies.medium,
    marginBottom: 8,
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  expiredDescription: {
    color: '#AAAAAA',
  },
  couponFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  expirySection: {
    flex: 1,
  },
  expiryLabel: {
    fontSize: 12,
    fontFamily: fontFamilies.regular,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  expiryDate: {
    fontSize: 14,
    fontFamily: fontFamilies.semibold,
    color: colors.text,
  },
  claimButton: {
    backgroundColor: colors.secondary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: 20,
  },
  claimButtonText: {
    fontSize: 14,
    fontFamily: fontFamilies.semibold,
    color: '#FFFFFF',
  },
  dottedBorder: {
    position: 'absolute',
    left: 100,
    top: 0,
    bottom: 0,
    width: 2,
    backgroundColor: 'transparent',
    borderLeftWidth: 2,
    borderLeftColor: colors.border,
    borderStyle: 'dashed',
  },
  emptyCouponsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.xl * 2,
  },
  emptyCouponsIcon: {
    fontSize: 64,
    marginBottom: spacing.lg,
  },
  emptyCouponsTitle: {
    fontSize: 20,
    fontFamily: fontFamilies.semibold,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  emptyCouponsDescription: {
    fontSize: 16,
    fontFamily: fontFamilies.regular,
    color: colors.textSecondary,
    textAlign: 'center',
    paddingHorizontal: spacing.lg,
  },
});

export default CouponsScreen;
