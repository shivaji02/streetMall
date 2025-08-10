import React, { useState, useEffect } from 'react';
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
  Modal,
} from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import { StarRating } from '../components/StarRating';
import { Icon } from '../components/Icon';
import { Button } from '../components/Button';
import { ReviewAPI } from '../api/reviewAPI';
import { colors, fontSizes, spacing, fontFamilies } from '../theme';

type EditReviewScreenRouteProp = RouteProp<RootStackParamList, 'EditReview'>;
type EditReviewScreenNavigationProp = StackNavigationProp<RootStackParamList, 'EditReview'>;

interface DeleteConfirmationModalProps {
  visible: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isDeleting: boolean;
}

const DeleteConfirmationModal: React.FC<DeleteConfirmationModalProps> = ({
  visible,
  onClose,
  onConfirm,
  isDeleting,
}) => (
  <Modal
    visible={visible}
    transparent
    animationType="fade"
    onRequestClose={onClose}
  >
    <View style={styles.modalOverlay}>
      <View style={styles.modalContent}>
        <Text style={styles.modalTitle}>Are you sure need to Delete your Review ?</Text>
        
        <View style={styles.modalButtons}>
          <Button
            title="No"
            onPress={onClose}
            variant="outline"
            style={styles.modalButton}
          />
          <Button
            title="Delete"
            onPress={onConfirm}
            loading={isDeleting}
            style={[styles.modalButton, styles.deleteButton]}
          />
        </View>
      </View>
    </View>
  </Modal>
);

const EditReviewScreen: React.FC = () => {
  const navigation = useNavigation<EditReviewScreenNavigationProp>();
  const route = useRoute<EditReviewScreenRouteProp>();
  const { reviewId } = route.params;

  const [rating, setRating] = useState<number>(4); // Sample data
  const [comment, setComment] = useState<string>('I am minna rose who loves doing parties & Events. My hobbies are drawing, Reading books.');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  const maxCommentLength = 500;

  useEffect(() => {
    // In a real app, you would fetch the review data by reviewId
    // For now, using sample data that matches the screenshot
  }, [reviewId]);

  const handleUpdateReview = async () => {
    if (rating === 0) {
      Alert.alert('Rating Required', 'Please select a rating before updating your review.');
      return;
    }

    if (comment.trim().length === 0) {
      Alert.alert('Review Required', 'Please write a review before updating.');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await ReviewAPI.updateReview(reviewId, rating, comment.trim());

      if (response.success) {
        Alert.alert(
          'Review Updated',
          'Your review has been updated successfully.',
          [
            {
              text: 'OK',
              onPress: () => navigation.goBack(),
            },
          ]
        );
      } else {
        Alert.alert('Error', response.error || 'Failed to update review. Please try again.');
      }
    } catch (error) {
      Alert.alert('Error', 'An unexpected error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteReview = async () => {
    setIsDeleting(true);

    try {
      const response = await ReviewAPI.deleteReview(reviewId);

      if (response.success) {
        setShowDeleteModal(false);
        Alert.alert(
          'Review Deleted',
          'Your review has been deleted successfully.',
          [
            {
              text: 'OK',
              onPress: () => navigation.goBack(),
            },
          ]
        );
      } else {
        Alert.alert('Error', response.error || 'Failed to delete review. Please try again.');
      }
    } catch (error) {
      Alert.alert('Error', 'An unexpected error occurred. Please try again.');
    } finally {
      setIsDeleting(false);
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
        <Text style={styles.headerTitle}>Edit the review</Text>
        <TouchableOpacity
          onPress={() => setShowDeleteModal(true)}
          style={styles.deleteIconButton}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Icon name="trash" size={24} color={colors.error} />
        </TouchableOpacity>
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

      {/* Save Button */}
      <View style={styles.footer}>
        <Button
          title="Save changes"
          onPress={handleUpdateReview}
          loading={isSubmitting}
          disabled={rating === 0 || comment.trim().length === 0}
          style={styles.submitButton}
        />
      </View>

      <DeleteConfirmationModal
        visible={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDeleteReview}
        isDeleting={isDeleting}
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
  deleteIconButton: {
    padding: spacing.xs,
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  modalContent: {
    backgroundColor: colors.background,
    borderRadius: 16,
    padding: spacing.xl,
    width: '100%',
    maxWidth: 320,
  },
  modalTitle: {
    fontSize: fontSizes.lg,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.xl,
    lineHeight: 24,
    fontFamily: fontFamilies.medium,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  modalButton: {
    flex: 1,
    marginTop: 0,
  },
  deleteButton: {
    backgroundColor: colors.error,
  },
});

export default EditReviewScreen;
