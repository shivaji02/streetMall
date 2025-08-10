/**
 * Map your font family names exactly as installed on iOS/Android.
 * Example families shown below. Replace with your Figma fonts.
 */
export const fontFamilies = {
  regular: 'Inter-Regular',
  medium: 'Inter-Medium',
  semibold: 'Inter-SemiBold',
  bold: 'Inter-Bold',
  italic: 'Inter-Italic',
} as const;

export type FontKey = keyof typeof fontFamilies;

export const fontSizes = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
} as const;

export type FontSize = keyof typeof fontSizes;

export const lineHeights = {
  tight: 1.1,
  normal: 1.3,
  relaxed: 1.45,
} as const;

export type LineHeightKey = keyof typeof lineHeights;

/**
 * Semantic text variants bound to size/weight/lineHeight.
 * Extend as needed.
 */
export const textVariants = {
  title1: {
    fontFamily: fontFamilies.bold,
    fontSize: fontSizes['3xl'],
    lineHeight: Math.round(fontSizes['3xl'] * lineHeights.relaxed),
  },
  title2: {
    fontFamily: fontFamilies.semibold,
    fontSize: fontSizes['2xl'],
    lineHeight: Math.round(fontSizes['2xl'] * lineHeights.relaxed),
  },
  subtitle: {
    fontFamily: fontFamilies.medium,
    fontSize: fontSizes.lg,
    lineHeight: Math.round(fontSizes.lg * lineHeights.normal),
  },
  body: {
    fontFamily: fontFamilies.regular,
    fontSize: fontSizes.md,
    lineHeight: Math.round(fontSizes.md * lineHeights.normal),
  },
  bodySecondary: {
    fontFamily: fontFamilies.regular,
    fontSize: fontSizes.sm,
    lineHeight: Math.round(fontSizes.sm * lineHeights.normal),
  },
  caption: {
    fontFamily: fontFamilies.regular,
    fontSize: fontSizes.xs,
    lineHeight: Math.round(fontSizes.xs * lineHeights.tight),
  },
} as const;

export type TextVariant = keyof typeof textVariants;
