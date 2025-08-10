import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Icon } from './Icon';
import { colors, spacing } from '../theme';

interface StarRatingProps {
  rating: number;
  onRatingChange?: (rating: number) => void;
  size?: number;
  readonly?: boolean;
  showHalfStars?: boolean;
}

export const StarRating: React.FC<StarRatingProps> = ({
  rating,
  onRatingChange,
  size = 24,
  readonly = false,
  showHalfStars = false,
}) => {
  const renderStar = (starIndex: number) => {
    const filled = starIndex <= rating;
    const halfFilled = showHalfStars && starIndex - 0.5 === rating;
    
    const iconName = filled ? 'star-filled' : halfFilled ? 'star-half' : 'star-outline';
    const color = filled || halfFilled ? colors.warning : colors.border;
    
    if (readonly) {
      return (
        <Icon
          key={starIndex}
          name={iconName}
          size={size}
          color={color}
          style={styles.star}
        />
      );
    }
    
    return (
      <TouchableOpacity
        key={starIndex}
        onPress={() => onRatingChange?.(starIndex)}
        style={styles.starButton}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Icon
          name={iconName}
          size={size}
          color={color}
        />
      </TouchableOpacity>
    );
  };
  
  return (
    <View style={styles.container}>
      {[1, 2, 3, 4, 5].map(renderStar)}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  star: {
    marginHorizontal: spacing.xs / 2,
  },
  starButton: {
    padding: spacing.xs / 2,
  },
});
