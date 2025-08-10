import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { AddIcon, EditIcon, SuccessIcon, WarningIcon, ErrorIcon } from '../components/Icon';
import { Heading1, Heading2, Heading3, BodyText, Caption } from '../components/Text';
import { colors, fontSizes, fontFamilies, spacing, borderRadius } from '../theme';

const ThemeSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {children}
  </View>
);

const ColorSwatch: React.FC<{ color: string; name: string; description?: string }> = ({ 
  color, 
  name, 
  description 
}) => (
  <View style={styles.colorSwatch}>
    <View style={[styles.colorBox, { backgroundColor: color }]} />
    <View style={styles.colorInfo}>
      <Text style={styles.colorName}>{name}</Text>
      <Text style={styles.colorValue}>{color}</Text>
      {description && <Text style={styles.colorDescription}>{description}</Text>}
    </View>
  </View>
);

export const ThemeShowcaseScreen: React.FC = () => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>🎨 StreetMall Design System</Text>
      <Text style={styles.subtitle}>
        Updated with proper Figma design tokens from theme folder
      </Text>

      <ThemeSection title="🌈 Color Palette">
        <View style={styles.colorGrid}>
          <ColorSwatch color={colors.primary} name="Primary" description="Modern blue - Main brand color" />
          <ColorSwatch color={colors.primaryDark} name="Primary Dark" description="Pressed states" />
          <ColorSwatch color={colors.secondary} name="Secondary" description="Amber - Accent color" />
          <ColorSwatch color={colors.success} name="Success" description="Positive actions" />
          <ColorSwatch color={colors.warning} name="Warning" description="Caution states" />
          <ColorSwatch color={colors.error} name="Error" description="Destructive actions" />
        </View>
      </ThemeSection>

      <ThemeSection title="📝 Typography Scale - Figma Integration">
        <View style={styles.typographyContainer}>
          <Heading1>Display (30px) - Hero Text</Heading1>
          <Heading2>Title (24px) - Large Headings</Heading2>
          <Heading3>Heading (20px) - Section Headers</Heading3>
          <Text style={styles.typographyExample}>
            <Text style={{ fontSize: fontSizes.lg, fontFamily: fontFamilies.semibold }}>
              Subheading (18px) - Subsections{'\n'}
            </Text>
            <Text style={{ fontSize: fontSizes.md, fontFamily: fontFamilies.regular }}>
              Body (16px) - Default readable text{'\n'}
            </Text>
            <BodyText>Body Text (16px) - Default readable text{'\n'}</BodyText>
            <Text style={{ fontSize: fontSizes.sm, fontFamily: fontFamilies.medium }}>
              Small (14px) - Labels and metadata{'\n'}
            </Text>
            <Caption>Caption (12px) - Fine print and secondary info</Caption>
          </Text>
          
          <View style={styles.typographyWeights}>
            <Text style={styles.weightTitle}>Font Weights Available (Inter):</Text>
            <Text style={{ fontFamily: fontFamilies.regular }}>Regular (400)</Text>
            <Text style={{ fontFamily: fontFamilies.medium }}>Medium (500)</Text>
            <Text style={{ fontFamily: fontFamilies.semibold }}>Semibold (600)</Text>
            <Text style={{ fontFamily: fontFamilies.bold }}>Bold (700)</Text>
          </View>
        </View>
      </ThemeSection>

      <ThemeSection title="📐 Spacing System">
        <View style={styles.spacingContainer}>
          {Object.entries(spacing).map(([key, value]) => (
            <View key={key} style={styles.spacingRow}>
              <Text style={styles.spacingLabel}>{key.toUpperCase()}</Text>
              <View style={[styles.spacingBox, { width: value * 2, height: value }]} />
              <Text style={styles.spacingValue}>{value}px</Text>
            </View>
          ))}
        </View>
      </ThemeSection>

      <ThemeSection title="🔄 Border Radius">
        <View style={styles.radiusContainer}>
          {Object.entries(borderRadius).map(([key, value]) => (
            <View key={key} style={styles.radiusRow}>
              <Text style={styles.radiusLabel}>{key.toUpperCase()}</Text>
              <View style={[styles.radiusBox, { borderRadius: value }]} />
              <Text style={styles.radiusValue}>{value}px</Text>
            </View>
          ))}
        </View>
      </ThemeSection>

      <ThemeSection title="🎯 Icon Integration">
        <View style={styles.iconIntegration}>
          <View style={styles.iconRow}>
            <AddIcon size={32} />
            <EditIcon size={32} />
            <SuccessIcon size={32} />
            <WarningIcon size={32} />
            <ErrorIcon size={32} />
          </View>
          <Text style={styles.iconDescription}>
            Icons automatically use theme colors for consistent branding
          </Text>
        </View>
      </ThemeSection>

      <ThemeSection title="🎪 Component Examples">
        <TouchableOpacity style={styles.primaryButton}>
          <AddIcon size={20} color={colors.inverse} />
          <Text style={styles.primaryButtonText}>Primary Action</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton}>
          <EditIcon size={20} />
          <Text style={styles.secondaryButtonText}>Secondary Action</Text>
        </TouchableOpacity>

        <View style={styles.cardExample}>
          <SuccessIcon size={24} />
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>Theme Integration</Text>
            <Text style={styles.cardSubtitle}>
              All components follow the same design tokens for consistency
            </Text>
          </View>
        </View>
      </ThemeSection>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          🚀 Ready for Figma asset integration
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.lg,
  },
  title: {
    fontSize: fontSizes['3xl'],
    fontFamily: fontFamilies.bold,
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: fontSizes.lg,
    fontFamily: fontFamilies.regular,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.xl,
    lineHeight: fontSizes.lg * 1.4,
  },
  section: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sectionTitle: {
    fontSize: fontSizes['2xl'],
    fontFamily: fontFamilies.bold,
    color: colors.text,
    marginBottom: spacing.md,
  },
  colorGrid: {
    gap: spacing.md,
  },
  colorSwatch: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.sm,
  },
  colorBox: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  colorInfo: {
    flex: 1,
  },
  colorName: {
    fontSize: fontSizes.lg,
    fontFamily: fontFamilies.semibold,
    color: colors.text,
  },
  colorValue: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    fontFamily: 'monospace',
  },
  colorDescription: {
    fontSize: fontSizes.sm,
    fontFamily: fontFamilies.regular,
    color: colors.muted,
  },
  typographyContainer: {
    gap: spacing.md,
  },
  typographyWeights: {
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  weightTitle: {
    fontSize: fontSizes.md,
    fontFamily: fontFamilies.semibold,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  typographyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    paddingVertical: spacing.sm,
  },
  typographyLabel: {
    width: 80,
    fontFamily: fontFamilies.medium,
    color: colors.textSecondary,
  },
  typographyExample: {
    flex: 1,
    color: colors.text,
  },
  spacingContainer: {
    gap: spacing.sm,
  },
  spacingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.xs,
  },
  spacingLabel: {
    width: 60,
    fontSize: fontSizes.sm,
    fontFamily: fontFamilies.medium,
    color: colors.textSecondary,
  },
  spacingBox: {
    backgroundColor: colors.primary,
    opacity: 0.7,
  },
  spacingValue: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    fontFamily: 'monospace',
  },
  radiusContainer: {
    gap: spacing.sm,
  },
  radiusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.xs,
  },
  radiusLabel: {
    width: 60,
    fontSize: fontSizes.sm,
    fontFamily: fontFamilies.medium,
    color: colors.textSecondary,
  },
  radiusBox: {
    width: 40,
    height: 40,
    backgroundColor: colors.secondary,
    opacity: 0.7,
  },
  radiusValue: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    fontFamily: 'monospace',
  },
  iconIntegration: {
    alignItems: 'center',
    gap: spacing.md,
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xl,
  },
  iconDescription: {
    fontSize: fontSizes.md,
    fontFamily: fontFamilies.regular,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  primaryButton: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.md,
  },
  primaryButtonText: {
    fontSize: fontSizes.lg,
    fontFamily: fontFamilies.semibold,
    color: colors.inverse,
  },
  secondaryButton: {
    backgroundColor: colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.md,
  },
  secondaryButtonText: {
    fontSize: fontSizes.lg,
    fontFamily: fontFamilies.semibold,
    color: colors.text,
  },
  cardExample: {
    backgroundColor: colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: fontSizes.lg,
    fontFamily: fontFamilies.semibold,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  cardSubtitle: {
    fontSize: fontSizes.md,
    fontFamily: fontFamilies.regular,
    color: colors.textSecondary,
  },
  footer: {
    backgroundColor: colors.primary,
    padding: spacing.xl,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    marginTop: spacing.lg,
    marginBottom: spacing.xl,
  },
  footerText: {
    fontSize: fontSizes.xl,
    fontFamily: fontFamilies.bold,
    color: colors.inverse,
    textAlign: 'center',
  },
});

export default ThemeShowcaseScreen;
