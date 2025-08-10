import React from 'react';
import { Text as RNText, TextProps as RNTextProps, TextStyle } from 'react-native';
import { colors, fontSizes, fontFamilies, lineHeights, textVariants } from '../theme';

export interface TextProps extends RNTextProps {
  /** Font size variant from theme */
  size?: keyof typeof fontSizes;
  /** Font family variant from theme */
  family?: keyof typeof fontFamilies;
  /** Line height variant from theme */
  lineHeight?: keyof typeof lineHeights;
  /** Text color from theme */
  color?: keyof typeof colors | string;
  /** Text variant from theme */
  variant?: keyof typeof textVariants;
}

/**
 * Enhanced Text component with theme integration
 */
export const Text: React.FC<TextProps> = ({
  size = 'md',
  family = 'regular',
  lineHeight = 'normal',
  color = 'text',
  variant,
  style,
  children,
  ...props
}) => {
  const dynamicStyle: TextStyle = variant ? textVariants[variant] : {
    fontSize: fontSizes[size],
    fontFamily: fontFamilies[family],
    lineHeight: Math.round(fontSizes[size] * lineHeights[lineHeight]),
    color: colors[color as keyof typeof colors] || color,
  };

  return (
    <RNText style={[dynamicStyle, style]} {...props}>
      {children}
    </RNText>
  );
};

// Semantic text components using variants
export const Heading1: React.FC<Omit<TextProps, 'variant'>> = (props) => (
  <Text variant="title1" {...props} />
);

export const Heading2: React.FC<Omit<TextProps, 'variant'>> = (props) => (
  <Text variant="title2" {...props} />
);

export const Heading3: React.FC<Omit<TextProps, 'variant'>> = (props) => (
  <Text variant="subtitle" {...props} />
);

export const BodyText: React.FC<Omit<TextProps, 'variant'>> = (props) => (
  <Text variant="body" {...props} />
);

export const Caption: React.FC<Omit<TextProps, 'variant'>> = (props) => (
  <Text variant="caption" {...props} />
);

export const SecondaryText: React.FC<Omit<TextProps, 'variant'>> = (props) => (
  <Text variant="bodySecondary" {...props} />
);

export default Text;
