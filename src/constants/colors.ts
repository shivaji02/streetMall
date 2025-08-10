/**
 * Design System - Color Palette
 * Update these values to match your Figma design system
 */

export const COLORS = {
  // Primary Brand Colors
  primary: {
    50: '#f0f9ff',   // Lightest
    100: '#e0f2fe',
    200: '#bae6fd',
    300: '#7dd3fc',
    400: '#38bdf8',
    500: '#0ea5e9',  // Base primary
    600: '#0284c7',
    700: '#0369a1',
    800: '#075985',
    900: '#0c4a6e',  // Darkest
  },

  // Secondary Colors
  secondary: {
    50: '#fafaf9',
    100: '#f5f5f4',
    200: '#e7e5e4',
    300: '#d6d3d1',
    400: '#a8a29e',
    500: '#78716c',  // Base secondary
    600: '#57534e',
    700: '#44403c',
    800: '#292524',
    900: '#1c1917',
  },

  // Semantic Colors
  success: {
    50: '#f0fdf4',
    500: '#22c55e',  // Base success
    600: '#16a34a',
    700: '#15803d',
  },

  warning: {
    50: '#fffbeb',
    500: '#f59e0b',  // Base warning
    600: '#d97706',
    700: '#b45309',
  },

  error: {
    50: '#fef2f2',
    500: '#ef4444',  // Base error
    600: '#dc2626',
    700: '#b91c1c',
  },

  // Neutral Colors
  neutral: {
    50: '#fafafa',   // Background
    100: '#f5f5f5',  // Light background
    200: '#e5e5e5',  // Border light
    300: '#d4d4d4',  // Border
    400: '#a3a3a3',  // Text muted
    500: '#737373',  // Text secondary
    600: '#525252',  // Text
    700: '#404040',  // Text dark
    800: '#262626',  // Text darker
    900: '#171717',  // Text darkest
  },

  // Special Colors
  white: '#ffffff',
  black: '#000000',
  transparent: 'transparent',

  // Aliases for common usage
  background: '#ffffff',
  surface: '#fafafa',
  text: '#171717',
  textSecondary: '#525252',
  textMuted: '#a3a3a3',
  border: '#e5e5e5',
  overlay: 'rgba(0, 0, 0, 0.5)',
} as const;
