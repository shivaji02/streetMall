export const colors = {
  // Brand
  primary: '#FF8FAD', // pink from Figma primary
  primaryDark: '#E76D9A', // slightly darker shade of primary
  primaryLight: '#FFA9C7', // lighter tint of primary
  secondary: '#FFE4EB', // light pink from Figma secondary
  secondaryDark: '#E6CCD2', // slightly darker shade of secondary
  secondaryLight: '#FFF0F4', // lighter tint of secondary

  // Grays
  background: '#FFFFFF',
  surface: '#F9FAFB',
  border: '#E5E7EB',
  muted: '#9CA3AF',
  text: '#111827',
  textSecondary: '#4B5563',
  inverse: '#0F172A',

  // State
  success: '#10B981', // green
  warning: '#F59E0B', // amber
  error: '#EF4444',   // red
  info: '#FF7DAE',    // brand pink as info color

  // Overlays
  overlay: 'rgba(0,0,0,0.5)',
} as const;

export type ColorToken = keyof typeof colors;
