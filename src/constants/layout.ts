/**
 * Design System - Spacing & Layout
 * Update these values to match your Figma design system
 */

export const SPACING = {
  // Base unit (typically 4px or 8px in design systems)
  unit: 4,

  // Spacing scale (multiply by unit)
  none: 0,
  xs: 4,     // 1 unit
  sm: 8,     // 2 units  
  md: 16,    // 4 units
  lg: 20,    // 5 units
  xl: 24,    // 6 units
  xxl: 32,   // 8 units
  xxxl: 48,  // 12 units
  huge: 64,  // 16 units
} as const;

export const LAYOUT = {
  // Container widths
  container: {
    sm: 320,
    md: 768,
    lg: 1024,
    xl: 1280,
  },

  // Screen padding
  screen: {
    horizontal: 16,
    vertical: 20,
  },

  // Component sizes
  header: {
    height: 56,
    statusBar: 24,
  },

  // Minimum touch targets (44px recommended)
  touchTarget: {
    minimum: 44,
    comfortable: 48,
  },
} as const;

export const BORDER_RADIUS = {
  none: 0,
  xs: 2,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 24,
  full: 9999, // Fully rounded
} as const;

export const SHADOWS = {
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
} as const;
