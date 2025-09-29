// src/screens/wallet/WithdrawScreen/WithdrawScreen.styles.ts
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
    height:80,
    justifyContent:'flex-end'
  },
  backButton: {
    padding: dimensions.padding.xs,
  },
    backIcon: {
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginLeft: 4,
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
    color: colors.success,
  },
  section: {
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
  amountInput: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: dimensions.borderRadius.md,
    padding: dimensions.padding.md,
    fontSize: fonts.sizes.lg,
    fontWeight: fonts.weights.bold,
    textAlign: 'center',
    marginBottom: dimensions.margin.sm,
    backgroundColor: colors.white,
  },
  noteText: {
    fontSize: fonts.sizes.sm,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  bankCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: dimensions.padding.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: dimensions.borderRadius.md,
    marginBottom: dimensions.margin.sm,
    backgroundColor: colors.white,
  },
  selectedBank: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryOverlay,
  },
  bankName: {
    fontSize: fonts.sizes.md,
    fontWeight: fonts.weights.medium,
    color: colors.textPrimary,
  },
  verifiedText: {
    fontSize: fonts.sizes.sm,
    color: colors.success,
    fontWeight: fonts.weights.medium,
  },
  addBankButton: {
    padding: dimensions.padding.md,
    borderWidth: 1,
    borderColor: colors.primary,
    borderStyle: 'dashed',
    borderRadius: dimensions.borderRadius.md,
    alignItems: 'center',
    backgroundColor: colors.white,
  },
  addBankText: {
    color: colors.primary,
    fontSize: fonts.sizes.md,
    fontWeight: fonts.weights.medium,
  },
  infoBox: {
    backgroundColor: colors.gray100,
    padding: dimensions.padding.lg,
    borderRadius: dimensions.borderRadius.md,
    marginBottom: dimensions.margin.lg,
  },
  infoTitle: {
    fontSize: fonts.sizes.md,
    fontWeight: fonts.weights.bold,
    marginBottom: dimensions.margin.sm,
    color: colors.textPrimary,
  },
  infoText: {
    fontSize: fonts.sizes.sm,
    color: colors.textSecondary,
    marginBottom: dimensions.margin.xs,
    lineHeight: fonts.lineHeights.relaxed * fonts.sizes.sm,
  },
  withdrawButton: {
    marginBottom: dimensions.margin.xl,
  },
});