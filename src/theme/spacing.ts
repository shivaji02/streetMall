/**
 * Spacing and Layout tokens
 * Based on Figma design system
 */

// Spacing System - OPTIMIZED FOR MOBILE
export const spacing = {
  xs: 4,    // Very tight spacing
  sm: 8,    // Small spacing
  md: 16,   // Standard spacing
  lg: 24,   // Large spacing
  xl: 32,   // Extra large spacing
  xxl: 48,  // Very large spacing
  xxxl: 64, // Maximum spacing
} as const;

export type SpacingToken = keyof typeof spacing;

// Border Radius - FROM FIGMA CORNER RADIUS
export const borderRadius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  round: 50,
} as const;

export type BorderRadiusToken = keyof typeof borderRadius;

// Elevation/Shadow
export const elevation = {
  none: 0,
  low: 2,
  medium: 4,
  high: 8,
  highest: 16,
} as const;

export type ElevationToken = keyof typeof elevation;
