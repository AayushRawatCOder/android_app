// src/screens/profile/SettingsScreen/SettingsScreen.styles.ts
import { StyleSheet } from 'react-native';
import { colors, fonts, dimensions } from '../../../constants';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.primary,
    paddingHorizontal: dimensions.padding.container,
    paddingVertical: dimensions.padding.lg,
    paddingTop: dimensions.padding.xl,
  },
  backButton: {
    padding: dimensions.padding.xs,
  },
  backButtonText: {
    color: colors.white,
    fontSize: fonts.sizes.lg,
    fontWeight: fonts.weights.bold,
  },
  content: {
    flex: 1,
  },
  settingSection: {
    marginTop: dimensions.margin.lg,
  },
  sectionTitle: {
    fontSize: fonts.sizes.md,
    fontWeight: fonts.weights.bold,
    color: colors.textPrimary,
    marginBottom: dimensions.margin.sm,
    marginHorizontal: dimensions.margin.md,
  },
  sectionContent: {
    backgroundColor: colors.white,
    marginHorizontal: dimensions.margin.md,
    borderRadius: dimensions.borderRadius.lg,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  settingItem: {
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  lastSettingItem: {
    borderBottomWidth: 0,
  },
  settingItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: dimensions.padding.md,
  },
  settingTextContainer: {
    flex: 1,
    marginRight: dimensions.margin.md,
  },
  settingTitle: {
    fontSize: fonts.sizes.md,
    fontWeight: fonts.weights.medium,
    color: colors.textPrimary,
    marginBottom: dimensions.margin.xs,
  },
  settingSubtitle: {
    fontSize: fonts.sizes.sm,
    color: colors.textSecondary,
    lineHeight: fonts.lineHeights.relaxed * fonts.sizes.sm,
  },
  destructiveText: {
    color: colors.error,
  },
  settingArrow: {
    fontSize: fonts.sizes.lg,
    color: colors.textSecondary,
    fontWeight: fonts.weights.bold,
  },
  appInfo: {
    alignItems: 'center',
    paddingVertical: dimensions.padding.xl,
    marginBottom: dimensions.margin.xl,
  },
  appVersion: {
    fontSize: fonts.sizes.sm,
    color: colors.textSecondary,
    marginBottom: dimensions.margin.xs,
  },
  lastUpdated: {
    fontSize: fonts.sizes.xs,
    color: colors.textSecondary,
  },
});