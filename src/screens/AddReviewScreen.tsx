import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  ScrollView,
  Image,
} from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import { StarRating } from '../components/StarRating';
import { Icon } from '../components/Icon';
import { Button } from '../components/Button';
import { ReviewAPI } from '../api/reviewAPI';
import { colors, fontSizes, spacing, fontFamilies } from '../theme';

type AddReviewScreenRouteProp = RouteProp<RootStackParamList, 'AddReview'>;
type AddReviewScreenNavigationProp = StackNavigationProp<RootStackParamList, 'AddReview'>;

const AddReviewScreen: React.FC = () => {
  const navigation = useNavigation<AddReviewScreenNavigationProp>();
  const route = useRoute<AddReviewScreenRouteProp>();
  const { merchantId } = route.params;

  const [rating, setRating] = useState<number>(0);
  const [comment, setComment] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const maxCommentLength = 500;

  const handleSubmitReview = async () => {
    if (rating === 0) {
      Alert.alert('Rating Required', 'Please select a rating before submitting your review.');
      return;
    }

    if (comment.trim().length === 0) {
      Alert.alert('Review Required', 'Please write a review before submitting.');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await ReviewAPI.submitReview(merchantId, rating, comment.trim());

      if (response.success) {
        Alert.alert(
          'Review Submitted',
          'Thank you for your review! It has been submitted successfully.',
          [
            {
              text: 'OK',
              onPress: () => navigation.goBack(),
            },
          ]
        );
      } else {
        Alert.alert('Error', response.error || 'Failed to submit review. Please try again.');
      }
    } catch (error) {
      Alert.alert('Error', 'An unexpected error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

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
        <Text style={styles.headerTitle}>Add the review</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* User Info */}
        <View style={styles.userSection}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1494790108755-2616b612b2ab?w=100&h=100&fit=crop&crop=face' }}
            style={styles.avatar}
          />
          <Text style={styles.userName}>Priya</Text>
        </View>

        {/* Rating Section */}
        <View style={styles.ratingSection}>
          <StarRating
            rating={rating}
            onRatingChange={setRating}
            size={32}
            readonly={false}
          />
        </View>

        {/* Review Input */}
        <View style={styles.reviewSection}>
          <Text style={styles.reviewLabel}>Your Review</Text>
          <View style={styles.textInputContainer}>
            <TextInput
              style={styles.textInput}
              placeholder="Share your experience..."
              placeholderTextColor={colors.textTertiary}
              value={comment}
              onChangeText={setComment}
              multiline
              maxLength={maxCommentLength}
              textAlignVertical="top"
            />
          </View>
          <Text style={styles.characterCount}>
            {comment.length}/{maxCommentLength}
          </Text>
        </View>
      </ScrollView>

      {/* Submit Button */}
      <View style={styles.footer}>
        <Button
          title="Post Review"
          onPress={handleSubmitReview}
          loading={isSubmitting}
          disabled={rating === 0 || comment.trim().length === 0}
          style={styles.submitButton}
        />
      </View>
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
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  userSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: spacing.md,
  },
  userName: {
    fontSize: fontSizes.md,
    fontWeight: '500',
    color: colors.text,
    fontFamily: fontFamilies.medium,
  },
  ratingSection: {
    alignItems: 'flex-start',
    paddingVertical: spacing.md,
  },
  reviewSection: {
    marginTop: spacing.lg,
  },
  reviewLabel: {
    fontSize: fontSizes.md,
    fontWeight: '500',
    color: colors.text,
    marginBottom: spacing.md,
    fontFamily: fontFamilies.medium,
  },
  textInputContainer: {
    backgroundColor: colors.backgroundSecondary,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    minHeight: 120,
    padding: spacing.md,
  },
  textInput: {
    flex: 1,
    fontSize: fontSizes.md,
    color: colors.text,
    fontFamily: fontFamilies.regular,
    lineHeight: 20,
  },
  characterCount: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    textAlign: 'right',
    marginTop: spacing.xs,
    fontFamily: fontFamilies.regular,
  },
  footer: {
    padding: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  submitButton: {
    marginTop: 0,
  },
});

export default AddReviewScreen;
