import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { colors, fontSizes, spacing, borderRadius } from '../theme';

/**
 * Design System Preview Component
 * Use this to verify that colors, typography, and spacing match Figma
 */
export const DesignSystemPreview: React.FC = () => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Design System Preview</Text>
      
      {/* Color Palette */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Colors</Text>
        <View style={styles.colorGrid}>
          <View style={[styles.colorBox, { backgroundColor: COLORS.primary }]}>
            <Text style={styles.colorLabel}>Primary</Text>
          </View>
          <View style={[styles.colorBox, { backgroundColor: COLORS.secondary }]}>
            <Text style={styles.colorLabel}>Secondary</Text>
          </View>
          <View style={[styles.colorBox, styles.backgroundBox, { backgroundColor: COLORS.background }]}>
            <Text style={[styles.colorLabel, { color: COLORS.text }]}>Background</Text>
          </View>
          <View style={[styles.colorBox, { backgroundColor: COLORS.error }]}>
            <Text style={styles.colorLabel}>Error</Text>
          </View>
          <View style={[styles.colorBox, { backgroundColor: COLORS.success }]}>
            <Text style={styles.colorLabel}>Success</Text>
          </View>
          <View style={[styles.colorBox, { backgroundColor: COLORS.warning }]}>
            <Text style={styles.colorLabel}>Warning</Text>
          </View>
        </View>
      </View>

      {/* Typography */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Typography</Text>
        <Text style={[styles.text, { fontSize: FONT_SIZE.display, fontWeight: FONT_WEIGHT.bold }]}>
          Display Text
        </Text>
        <Text style={[styles.text, { fontSize: FONT_SIZE.xxxl, fontWeight: FONT_WEIGHT.bold }]}>
          Heading 1
        </Text>
        <Text style={[styles.text, { fontSize: FONT_SIZE.xxl, fontWeight: FONT_WEIGHT.semibold }]}>
          Heading 2
        </Text>
        <Text style={[styles.text, { fontSize: FONT_SIZE.xl, fontWeight: FONT_WEIGHT.medium }]}>
          Heading 3
        </Text>
        <Text style={[styles.text, { fontSize: FONT_SIZE.lg, fontWeight: FONT_WEIGHT.regular }]}>
          Body Large
        </Text>
        <Text style={[styles.text, { fontSize: FONT_SIZE.md, fontWeight: FONT_WEIGHT.regular }]}>
          Body Text
        </Text>
        <Text style={[styles.text, { fontSize: FONT_SIZE.sm, fontWeight: FONT_WEIGHT.regular, color: COLORS.textSecondary }]}>
          Caption Text
        </Text>
      </View>

      {/* Buttons */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Buttons</Text>
        
        <TouchableOpacity style={[styles.button, styles.primaryButton]}>
          <Text style={styles.primaryButtonText}>Primary Button</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={[styles.button, styles.secondaryButton]}>
          <Text style={styles.secondaryButtonText}>Secondary Button</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={[styles.button, styles.outlineButton]}>
          <Text style={styles.outlineButtonText}>Outline Button</Text>
        </TouchableOpacity>
      </View>

      {/* Spacing */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Spacing</Text>
        <View style={styles.spacingDemo}>
          <View style={[styles.spacingBox, { margin: SPACING.xs }]}>
            <Text style={styles.spacingLabel}>XS ({SPACING.xs}px)</Text>
          </View>
          <View style={[styles.spacingBox, { margin: SPACING.sm }]}>
            <Text style={styles.spacingLabel}>SM ({SPACING.sm}px)</Text>
          </View>
          <View style={[styles.spacingBox, { margin: SPACING.md }]}>
            <Text style={styles.spacingLabel}>MD ({SPACING.md}px)</Text>
          </View>
          <View style={[styles.spacingBox, { margin: SPACING.lg }]}>
            <Text style={styles.spacingLabel}>LG ({SPACING.lg}px)</Text>
          </View>
        </View>
      </View>

      {/* Border Radius */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Border Radius</Text>
        <View style={styles.radiusDemo}>
          <View style={[styles.radiusBox, { borderRadius: BORDER_RADIUS.xs }]}>
            <Text style={styles.radiusLabel}>XS</Text>
          </View>
          <View style={[styles.radiusBox, { borderRadius: BORDER_RADIUS.sm }]}>
            <Text style={styles.radiusLabel}>SM</Text>
          </View>
          <View style={[styles.radiusBox, { borderRadius: BORDER_RADIUS.md }]}>
            <Text style={styles.radiusLabel}>MD</Text>
          </View>
          <View style={[styles.radiusBox, { borderRadius: BORDER_RADIUS.lg }]}>
            <Text style={styles.radiusLabel}>LG</Text>
          </View>
          <View style={[styles.radiusBox, { borderRadius: BORDER_RADIUS.xl }]}>
            <Text style={styles.radiusLabel}>XL</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: SPACING.lg,
  },
  title: {
    fontSize: FONT_SIZE.xxxl,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.text,
    marginBottom: SPACING.xl,
    textAlign: 'center',
  },
  section: {
    marginBottom: SPACING.xxl,
  },
  sectionTitle: {
    fontSize: FONT_SIZE.xl,
    fontWeight: FONT_WEIGHT.semibold,
    color: COLORS.text,
    marginBottom: SPACING.lg,
  },
  colorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
  },
  colorBox: {
    width: 80,
    height: 80,
    borderRadius: BORDER_RADIUS.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backgroundBox: {
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  colorLabel: {
    color: COLORS.textInverse,
    fontSize: FONT_SIZE.xs,
    fontWeight: FONT_WEIGHT.medium,
    textAlign: 'center',
  },
  text: {
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  button: {
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
    marginBottom: SPACING.md,
    minHeight: 48,
    justifyContent: 'center',
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
  },
  primaryButtonText: {
    color: COLORS.textInverse,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.semibold,
  },
  secondaryButton: {
    backgroundColor: COLORS.secondary,
  },
  secondaryButtonText: {
    color: COLORS.textInverse,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.semibold,
  },
  outlineButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  outlineButtonText: {
    color: COLORS.primary,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.semibold,
  },
  spacingDemo: {
    backgroundColor: COLORS.backgroundSecondary,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
  },
  spacingBox: {
    backgroundColor: COLORS.primary,
    padding: SPACING.sm,
    borderRadius: BORDER_RADIUS.xs,
    marginBottom: SPACING.xs,
  },
  spacingLabel: {
    color: COLORS.textInverse,
    fontSize: FONT_SIZE.xs,
    fontWeight: FONT_WEIGHT.medium,
  },
  radiusDemo: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
  },
  radiusBox: {
    width: 60,
    height: 60,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radiusLabel: {
    color: COLORS.textInverse,
    fontSize: FONT_SIZE.xs,
    fontWeight: FONT_WEIGHT.medium,
  },
});
