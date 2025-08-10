/**
 * Design System - Typography Scale
 * Update these values to match your Figma design system
 */

export const TYPOGRAPHY = {
  // Font Families
  FONT_FAMILY: {
    primary: 'System', // Replace with your custom font
    secondary: 'System',
    mono: 'Courier',
  },

  // Font Sizes (in pixels from Figma)
  FONT_SIZE: {
    xs: 10,    // Caption, fine print
    sm: 12,    // Small text, labels
    base: 14,  // Body text, default
    md: 16,    // Body text, readable
    lg: 18,    // Subheadings
    xl: 20,    // Headings
    xxl: 24,   // Large headings
    xxxl: 32,  // Display text
    display: 48, // Hero text
  },

  // Font Weights
  FONT_WEIGHT: {
    thin: '100',
    light: '300',
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    heavy: '800',
    black: '900',
  },

  // Line Heights (calculated from Figma)
  LINE_HEIGHT: {
    tight: 1.2,   // 120%
    normal: 1.4,  // 140%
    relaxed: 1.6, // 160%
    loose: 1.8,   // 180%
  },

  // Letter Spacing
  LETTER_SPACING: {
    tight: -0.5,
    normal: 0,
    wide: 0.5,
    wider: 1,
  },
} as const;
