import { StyleSheet } from 'react-native';
import { colors, fonts, dimensions } from '../../../constants';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: dimensions.padding.md,
    paddingVertical: dimensions.padding.sm,
    height: 64,
  },
  backButton: {
    padding: dimensions.padding.sm,
  },
  headerTitleContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: fonts.sizes.lg,
    fontWeight: fonts.weights.bold,
    color: colors.white,
  },
  content: {
    flex: 1,
    paddingTop: dimensions.padding.sm,
  },
  settingSection: {
    marginBottom: dimensions.margin.lg,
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
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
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
  },
  settingSubtitle: {
    fontSize: fonts.sizes.sm,
    color: colors.textSecondary,
    lineHeight: fonts.lineHeights.relaxed * fonts.sizes.sm,
  },
  destructiveText: {
    color: colors.error,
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: colors.white,
    padding: dimensions.padding.lg,
    borderRadius: dimensions.borderRadius.lg,
    width: '80%',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: fonts.sizes.lg,
    fontWeight: fonts.weights.bold,
    color: colors.textPrimary,
    marginBottom: dimensions.margin.md,
  },
  modalInput: {
    width: '100%',
    borderWidth: 1,
    borderColor: colors.borderLight,
    borderRadius: dimensions.borderRadius.sm,
    padding: dimensions.padding.sm,
    fontSize: fonts.sizes.md,
    marginBottom: dimensions.margin.md,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    gap: dimensions.margin.sm,
  },
  modalButton: {
    flex: 1,
    alignItems: 'center',
    padding: dimensions.padding.md,
    borderRadius: dimensions.borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  modalConfirmButton: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  modalButtonText: {
    fontSize: fonts.sizes.md,
    color: colors.primary,
    fontWeight: fonts.weights.bold,
  },
  modalConfirmText: {
    color: colors.white,
  },
});