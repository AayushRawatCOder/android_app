// src/screens/wallet/AddFundsScreen/AddFundsScreen.styles.ts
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
    padding: dimensions.padding.container,
  },
  balanceCard: {
    backgroundColor: colors.white,
    padding: dimensions.padding.lg,
    borderRadius: dimensions.borderRadius.lg,
    marginBottom: dimensions.margin.lg,
    alignItems: 'center',
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  balanceLabel: {
    fontSize: fonts.sizes.md,
    color: colors.textSecondary,
    marginBottom: dimensions.margin.xs,
  },
  balanceAmount: {
    fontSize: fonts.sizes.xxl,
    fontWeight: fonts.weights.bold,
    color: colors.primary,
  },
  amountSection: {
    backgroundColor: colors.white,
    padding: dimensions.padding.lg,
    borderRadius: dimensions.borderRadius.lg,
    marginBottom: dimensions.margin.lg,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: fonts.sizes.lg,
    fontWeight: fonts.weights.bold,
    marginBottom: dimensions.margin.md,
    color: colors.textPrimary,
  },
  quickAmountsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: dimensions.spacing.sm,
    marginBottom: dimensions.margin.lg,
  },
  amountCard: {
    flex: 0.3,
    backgroundColor: colors.gray100,
    padding: dimensions.padding.md,
    borderRadius: dimensions.borderRadius.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  selectedAmount: {
    backgroundColor: colors.primaryOverlay,
    borderColor: colors.primary,
  },
  amountText: {
    fontSize: fonts.sizes.md,
    fontWeight: fonts.weights.semiBold,
    color: colors.textPrimary,
  },
  selectedAmountText: {
    color: colors.primary,
  },
  customInput: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: dimensions.borderRadius.md,
    padding: dimensions.padding.md,
    fontSize: fonts.sizes.md,
    textAlign: 'center',
    backgroundColor: colors.white,
  },
  warningBox: {
    backgroundColor: colors.warningLight,
    padding: dimensions.padding.md,
    borderRadius: dimensions.borderRadius.md,
    marginBottom: dimensions.margin.lg,
    borderLeftWidth: 4,
    borderLeftColor: colors.warning,
  },
  warningText: {
    fontSize: fonts.sizes.sm,
    color: colors.textPrimary,
    textAlign: 'center',
    lineHeight: fonts.lineHeights.relaxed * fonts.sizes.sm,
  },
  addFundsButton: {
    marginBottom: dimensions.margin.xl,
  },
});