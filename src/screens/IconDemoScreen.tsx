import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { 
  Icon, 
  AddIcon, 
  EditIcon, 
  DeleteIcon, 
  BackIcon, 
  CloseIcon, 
  MenuIcon,
  SuccessIcon,
  WarningIcon,
  ErrorIcon,
  FacebookIcon,
  TwitterIcon,
  InstagramIcon
} from '../components/Icon';
import { colors, fontSizes, spacing, borderRadius } from '../theme';

const IconSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>{title}</Text>
    <View style={styles.iconGrid}>
      {children}
    </View>
  </View>
);

const IconDemo: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <View style={styles.iconDemo}>
    <Text style={styles.iconLabel}>{label}</Text>
    <View style={styles.iconRow}>
      {children}
    </View>
  </View>
);

export const IconDemoScreen: React.FC = () => {
  const iconSizes = [16, 24, 32, 48];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>🎨 Icon System Demo</Text>
      <Text style={styles.subtitle}>
        Replace placeholder icons with your Figma exports
      </Text>

      <IconSection title="📱 Actions">
        <IconDemo label="Add">
          {iconSizes.map(size => (
            <AddIcon key={size} size={size} color={COLORS.primary} />
          ))}
        </IconDemo>
        <IconDemo label="Edit">
          {iconSizes.map(size => (
            <EditIcon key={size} size={size} color={COLORS.secondary} />
          ))}
        </IconDemo>
        <IconDemo label="Delete">
          {iconSizes.map(size => (
            <DeleteIcon key={size} size={size} color={COLORS.error} />
          ))}
        </IconDemo>
      </IconSection>

      <IconSection title="🧭 Navigation">
        <IconDemo label="Back">
          {iconSizes.map(size => (
            <BackIcon key={size} size={size} color={COLORS.textSecondary} />
          ))}
        </IconDemo>
        <IconDemo label="Close">
          {iconSizes.map(size => (
            <CloseIcon key={size} size={size} color={COLORS.textTertiary} />
          ))}
        </IconDemo>
        <IconDemo label="Menu">
          {iconSizes.map(size => (
            <MenuIcon key={size} size={size} color={COLORS.primary} />
          ))}
        </IconDemo>
      </IconSection>

      <IconSection title="🎯 Status">
        <IconDemo label="Success">
          {iconSizes.map(size => (
            <SuccessIcon key={size} size={size} />
          ))}
        </IconDemo>
        <IconDemo label="Warning">
          {iconSizes.map(size => (
            <WarningIcon key={size} size={size} />
          ))}
        </IconDemo>
        <IconDemo label="Error">
          {iconSizes.map(size => (
            <ErrorIcon key={size} size={size} />
          ))}
        </IconDemo>
      </IconSection>

      <IconSection title="🌐 Social">
        <IconDemo label="Facebook">
          {iconSizes.map(size => (
            <FacebookIcon key={size} size={size} />
          ))}
        </IconDemo>
        <IconDemo label="Twitter">
          {iconSizes.map(size => (
            <TwitterIcon key={size} size={size} />
          ))}
        </IconDemo>
        <IconDemo label="Instagram">
          {iconSizes.map(size => (
            <InstagramIcon key={size} size={size} />
          ))}
        </IconDemo>
      </IconSection>

      <IconSection title="⚙️ Generic Usage">
        <View style={styles.usageExample}>
          <Text style={styles.usageTitle}>Dynamic Icon Usage with Theme Colors:</Text>
          <View style={styles.usageRow}>
            <Icon category="actions" name="add" size={32} color={COLORS.primary} />
            <Icon category="navigation" name="back" size={32} color={COLORS.textSecondary} />
            <Icon category="status" name="success" size={32} color={COLORS.success} />
            <Icon category="status" name="warning" size={32} color={COLORS.warning} />
            <Icon category="status" name="error" size={32} color={COLORS.error} />
          </View>
          <Text style={[styles.usageTitle, { marginTop: SPACING.md, fontSize: FONT_SIZE.md }]}>
            Theme Integration: primary, textSecondary, success, warning, error
          </Text>
        </View>
      </IconSection>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>🎨 Theme Integration Guide</Text>
        <Text style={styles.infoText}>
          1. Export your Figma icons as PNG files (1x, 2x, 3x){'\n'}
          2. Replace the placeholder files in src/assets/icons/{'\n'}
          3. Use theme colors: primary, secondary, success, warning, error{'\n'}
          4. Follow typography scale: xs(11) → display(28){'\n'}
          5. Apply consistent spacing: xs(4) → xxxl(64){'\n'}
          6. Use border radius: xs(4) → round(50)
        </Text>
      </View>

      <TouchableOpacity style={styles.replaceButton}>
        <Text style={styles.replaceButtonText}>
          🎨 Replace with Figma Icons
        </Text>
      </TouchableOpacity>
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
    fontSize: FONT_SIZE.display,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
  subtitle: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.regular,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.xl,
    lineHeight: FONT_SIZE.lg * 1.4,
  },
  section: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.borderSecondary,
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: FONT_SIZE.xxl,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  iconGrid: {
    gap: SPACING.md,
  },
  iconDemo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderSecondary,
  },
  iconLabel: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.medium,
    color: COLORS.text,
    width: 80,
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.lg,
    flex: 1,
    justifyContent: 'flex-end',
  },
  usageExample: {
    backgroundColor: COLORS.backgroundSecondary,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.borderSecondary,
  },
  usageTitle: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.semibold,
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  usageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xl,
    justifyContent: 'center',
    paddingVertical: SPACING.sm,
  },
  infoCard: {
    backgroundColor: COLORS.backgroundSecondary,
    padding: SPACING.xl,
    borderRadius: BORDER_RADIUS.lg,
    marginVertical: SPACING.xl,
    borderWidth: 1,
    borderColor: COLORS.borderSecondary,
  },
  infoTitle: {
    fontSize: FONT_SIZE.xl,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  infoText: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.regular,
    color: COLORS.textSecondary,
    lineHeight: FONT_SIZE.lg * 1.5,
  },
  replaceButton: {
    backgroundColor: COLORS.primary,
    padding: SPACING.xl,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
    marginBottom: SPACING.xl,
    shadowColor: COLORS.primary,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  replaceButtonText: {
    color: COLORS.textInverse,
    fontSize: FONT_SIZE.xl,
    fontWeight: FONT_WEIGHT.bold,
  },
});
