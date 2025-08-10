import React from 'react';
import { Text, TextStyle, StyleProp } from 'react-native';
import { colors } from '../theme';

export interface IconProps {
  /** Icon name */
  name: string;
  /** Icon size in pixels */
  size?: number;
  /** Icon color */
  color?: string;
  /** Additional styles */
  style?: StyleProp<TextStyle>;
}

// Simple icon mapping using Unicode symbols for now
// In a real app, you would use react-native-vector-icons or similar
const iconMap: Record<string, string> = {
  'arrow-left': '←',
  'arrow-right': '→',
  'star-filled': '★',
  'star-outline': '☆',
  'star-half': '★', // Using filled star for half for now
  'heart': '♥',
  'heart-outline': '♡',
  'trash': '🗑',
  'edit': '✏',
  'add': '+',
  'close': '×',
  'menu': '☰',
  'search': '🔍',
  'camera': '📷',
  'location': '📍',
  'phone': '📞',
  'email': '📧',
  'web': '🌐',
  'share': '↗',
  'filter': '⚙',
  'sort': '↕',
  'check': '✓',
  'chevron-down': '▼',
  'chevron-up': '▲',
  'chevron-left': '◀',
  'chevron-right': '▶',
  'more': '⋯',
  'info': 'ℹ',
  'warning': '⚠',
  'error': '⚠',
  'success': '✓',
};

/**
 * Simple Icon component using Unicode symbols
 * In production, replace with react-native-vector-icons or similar
 */
export const Icon: React.FC<IconProps> = ({
  name,
  size = 24,
  color = colors.text,
  style,
}) => {
  const iconSymbol = iconMap[name] || '?';
  
  return (
    <Text
      style={[
        {
          fontSize: size,
          color,
          textAlign: 'center',
          lineHeight: size,
        },
        style,
      ]}
    >
      {iconSymbol}
    </Text>
  );
};

// Predefined icon components for common use cases
export const AddIcon: React.FC<Omit<IconProps, 'name'>> = (props) => (
  <Icon name="add" color={colors.primary} {...props} />
);

export const EditIcon: React.FC<Omit<IconProps, 'name'>> = (props) => (
  <Icon name="edit" color={colors.secondary} {...props} />
);

export const DeleteIcon: React.FC<Omit<IconProps, 'name'>> = (props) => (
  <Icon name="trash" color={colors.error} {...props} />
);

export const BackIcon: React.FC<Omit<IconProps, 'name'>> = (props) => (
  <Icon name="arrow-left" color={colors.textSecondary} {...props} />
);

export const CloseIcon: React.FC<Omit<IconProps, 'name'>> = (props) => (
  <Icon name="close" color={colors.muted} {...props} />
);

export const MenuIcon: React.FC<Omit<IconProps, 'name'>> = (props) => (
  <Icon name="menu" color={colors.text} {...props} />
);

export const SearchIcon: React.FC<Omit<IconProps, 'name'>> = (props) => (
  <Icon name="search" color={colors.textSecondary} {...props} />
);

export const HeartIcon: React.FC<Omit<IconProps, 'name'>> = (props) => (
  <Icon name="heart" color={colors.error} {...props} />
);

export const StarIcon: React.FC<Omit<IconProps, 'name'>> = (props) => (
  <Icon name="star-filled" color={colors.warning} {...props} />
);
