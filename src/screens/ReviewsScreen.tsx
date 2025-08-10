import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  Image,
  RefreshControl,
} from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList, Review, RatingBreakdown } from '../types';
import { StarRating } from '../components/StarRating';
import { Icon } from '../components/Icon';
import { ReviewAPI } from '../api/reviewAPI';
import { colors, fontSizes, spacing, fontFamilies } from '../theme';

type ReviewsScreenRouteProp = RouteProp<RootStackParamList, 'Reviews'>;
type ReviewsScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Reviews'>;

interface ReviewItemProps {
  review: Review;
  onEdit?: (reviewId: string) => void;
}

const ReviewItem: React.FC<ReviewItemProps> = ({ review, onEdit }) => {
  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      month: 'numeric',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <View style={styles.reviewItem}>
      <View style={styles.reviewHeader}>
        <View style={styles.userInfo}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1494790108755-2616b612b2ab?w=100&h=100&fit=crop&crop=face' }}
            style={styles.reviewAvatar}
          />
          <View style={styles.userDetails}>
            <Text style={styles.reviewUserName}>{review.userName}</Text>
            <Text style={styles.reviewDate}>{formatDate(review.timestamp)}</Text>
          </View>
        </View>
        <View style={styles.reviewMeta}>
          <Text style={styles.likeCount}>23</Text>
          <TouchableOpacity style={styles.likeButton}>
            <Icon name="heart" size={16} color={colors.error} />
          </TouchableOpacity>
        </View>
      </View>
      
      <StarRating rating={review.rating} readonly size={16} />
      
      <Text style={styles.reviewComment}>{review.comment}</Text>
    </View>
  );
};

interface RatingBarProps {
  rating: number;
  count: number;
  total: number;
}

const RatingBar: React.FC<RatingBarProps> = ({ rating, count, total }) => {
  const percentage = total > 0 ? (count / total) * 100 : 0;
  
  return (
    <View style={styles.ratingBarContainer}>
      <Text style={styles.ratingNumber}>{rating}</Text>
      <View style={styles.progressBarContainer}>
        <View style={styles.progressBarBackground}>
          <View style={[styles.progressBarFill, { width: `${percentage}%` }]} />
        </View>
      </View>
    </View>
  );
};

const ReviewsScreen: React.FC = () => {
  const navigation = useNavigation<ReviewsScreenNavigationProp>();
  const route = useRoute<ReviewsScreenRouteProp>();
  const { merchantId } = route.params;

  const [reviews, setReviews] = useState<Review[]>([]);
  const [ratingBreakdown, setRatingBreakdown] = useState<RatingBreakdown>({
    5: 0, 4: 0, 3: 0, 2: 0, 1: 0
  });
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  const calculateAverageRating = (breakdown: RatingBreakdown) => {
    const total = Object.values(breakdown).reduce((sum, count) => sum + count, 0);
    if (total === 0) return 0;
    
    const weightedSum = Object.entries(breakdown).reduce(
      (sum, [rating, count]) => sum + (parseInt(rating) * count),
      0
    );
    
    return parseFloat((weightedSum / total).toFixed(1));
  };

  const getTotalReviews = (breakdown: RatingBreakdown) => {
    return Object.values(breakdown).reduce((sum, count) => sum + count, 0);
  };

  const loadReviewsData = useCallback(async () => {
    try {
      const [reviewsResponse, breakdownResponse] = await Promise.all([
        ReviewAPI.getReviews(merchantId),
        ReviewAPI.getRatingBreakdown(merchantId),
      ]);

      if (reviewsResponse.success) {
        setReviews(reviewsResponse.data);
      }

      if (breakdownResponse.success) {
        setRatingBreakdown(breakdownResponse.data);
      }
    } catch (error) {
      console.error('Error loading reviews data:', error);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, [merchantId]);

  useEffect(() => {
    loadReviewsData();
  }, [loadReviewsData]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    loadReviewsData();
  };

  const averageRating = calculateAverageRating(ratingBreakdown);
  const totalReviews = getTotalReviews(ratingBreakdown);

  const renderReviewItem = ({ item }: { item: Review }) => (
    <ReviewItem review={item} />
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Icon name="arrow-left" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Reviews & Ratings</Text>
        <View style={styles.headerRight} />
      </View>

      <FlatList
        data={reviews}
        renderItem={renderReviewItem}
        keyExtractor={(item) => item.id}
        refreshControl={
          <RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />
        }
        ListHeaderComponent={() => (
          <View style={styles.ratingsOverview}>
            {/* Overall Rating */}
            <View style={styles.overallRating}>
              <Text style={styles.averageRating}>{averageRating}</Text>
              <StarRating rating={averageRating} readonly size={20} showHalfStars />
              <Text style={styles.totalReviewsText}>({totalReviews} reviews)</Text>
            </View>

            {/* Rating Breakdown */}
            <View style={styles.ratingBreakdown}>
              {[5, 4, 3, 2, 1].map((rating) => (
                <RatingBar
                  key={rating}
                  rating={rating}
                  count={ratingBreakdown[rating as keyof RatingBreakdown]}
                  total={totalReviews}
                />
              ))}
            </View>
          </View>
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backButton: {
    padding: spacing.xs,
  },
  headerTitle: {
    fontSize: fontSizes.lg,
    fontWeight: '600',
    color: colors.text,
    fontFamily: fontFamilies.medium,
  },
  headerRight: {
    width: 32,
  },
  listContent: {
    paddingBottom: spacing.xl,
  },
  ratingsOverview: {
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  overallRating: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  averageRating: {
    fontSize: 48,
    fontWeight: '700',
    color: colors.text,
    fontFamily: fontFamilies.bold,
    marginBottom: spacing.xs,
  },
  totalReviewsText: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    fontFamily: fontFamilies.regular,
  },
  ratingBreakdown: {
    gap: spacing.sm,
  },
  ratingBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  ratingNumber: {
    fontSize: fontSizes.md,
    fontWeight: '500',
    color: colors.text,
    width: 16,
    fontFamily: fontFamilies.medium,
  },
  progressBarContainer: {
    flex: 1,
  },
  progressBarBackground: {
    height: 8,
    backgroundColor: colors.border,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: colors.warning,
    borderRadius: 4,
  },
  reviewItem: {
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  reviewAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: spacing.md,
  },
  userDetails: {
    flex: 1,
  },
  reviewUserName: {
    fontSize: fontSizes.md,
    fontWeight: '500',
    color: colors.text,
    fontFamily: fontFamilies.medium,
  },
  reviewDate: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    marginTop: 2,
    fontFamily: fontFamilies.regular,
  },
  reviewMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  likeCount: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    fontFamily: fontFamilies.regular,
  },
  likeButton: {
    padding: spacing.xs / 2,
  },
  reviewComment: {
    fontSize: fontSizes.md,
    color: colors.text,
    lineHeight: 20,
    marginTop: spacing.md,
    fontFamily: fontFamilies.regular,
  },
});

export default ReviewsScreen;
