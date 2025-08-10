/**
 * Component Style Utilities
 * Helper functions for consistent styling across components
 */

import { TextStyle, ViewStyle } from 'react-native';
import { TYPOGRAPHY } from './typography';
import { SPACING, BORDER_RADIUS, SHADOWS } from './layout';
import { COLORS } from './colors';

export const createTextStyle = (
  size: keyof typeof TYPOGRAPHY.FONT_SIZE,
  weight: keyof typeof TYPOGRAPHY.FONT_WEIGHT = 'regular',
  color: string = COLORS.text
): TextStyle => ({
  fontSize: TYPOGRAPHY.FONT_SIZE[size],
  fontWeight: TYPOGRAPHY.FONT_WEIGHT[weight],
  color,
  fontFamily: TYPOGRAPHY.FONT_FAMILY.primary,
});

export const createButtonStyle = (
  variant: 'primary' | 'secondary' | 'outline' = 'primary',
  size: 'sm' | 'md' | 'lg' = 'md'
): ViewStyle => {
  const baseStyle: ViewStyle = {
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  };

  // Size variants
  const sizeStyles = {
    sm: {
      paddingHorizontal: SPACING.md,
      paddingVertical: SPACING.sm,
      minHeight: 32,
    },
    md: {
      paddingHorizontal: SPACING.lg,
      paddingVertical: SPACING.md,
      minHeight: 44,
    },
    lg: {
      paddingHorizontal: SPACING.xl,
      paddingVertical: SPACING.lg,
      minHeight: 56,
    },
  };

  // Variant styles
  const variantStyles = {
    primary: {
      backgroundColor: COLORS.primary[500],
      ...SHADOWS.sm,
    },
    secondary: {
      backgroundColor: COLORS.neutral[100],
      borderWidth: 1,
      borderColor: COLORS.neutral[200],
    },
    outline: {
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderColor: COLORS.primary[500],
    },
  };

  return {
    ...baseStyle,
    ...sizeStyles[size],
    ...variantStyles[variant],
  };
};

export const createCardStyle = (elevated: boolean = true): ViewStyle => ({
  backgroundColor: COLORS.white,
  borderRadius: BORDER_RADIUS.lg,
  padding: SPACING.lg,
  ...(elevated ? SHADOWS.md : {}),
});

export const createInputStyle = (): ViewStyle => ({
  borderWidth: 1,
  borderColor: COLORS.neutral[300],
  borderRadius: BORDER_RADIUS.md,
  paddingHorizontal: SPACING.md,
  paddingVertical: SPACING.md,
  backgroundColor: COLORS.white,
  minHeight: 44,
});

// Screen layout helpers
export const SCREEN_STYLES = {
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  } as ViewStyle,
  
  content: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
  } as ViewStyle,
  
  header: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.primary[500],
  } as ViewStyle,
} as const;
