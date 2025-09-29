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
    paddingVertical: dimensions.padding.md,
    paddingTop: dimensions.padding.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 80,
  },
  backButton: {
    padding: dimensions.padding.sm,
  },
  backButtonText: {
    fontSize: fonts.sizes.lg,
    color: colors.white,
    fontWeight: fonts.weights.medium,
  },
  headerTitle: {
    fontSize: fonts.sizes.lg,
    fontWeight: fonts.weights.bold,
    color: colors.white,
  },
  placeholder: {
    width: 60,
  },
  content: {
    flex: 1,
  },
  gameInfoCard: {
    backgroundColor: colors.white,
    margin: dimensions.margin.md,
    borderRadius: dimensions.borderRadius.lg,
    padding: dimensions.padding.lg,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  gameHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: dimensions.margin.md,
  },
  gameName: {
    fontSize: fonts.sizes.lg,
    fontWeight: fonts.weights.bold,
    color: colors.textPrimary,
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: dimensions.padding.sm,
    paddingVertical: dimensions.padding.xs,
    borderRadius: dimensions.borderRadius.sm,
  },
  statusText: {
    fontSize: fonts.sizes.xs,
    fontWeight: fonts.weights.bold,
    color: colors.white,
  },
  gameDetails: {
    gap: dimensions.spacing.sm,
  },
  detailItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: fonts.sizes.md,
    color: colors.textSecondary,
  },
  detailValue: {
    fontSize: fonts.sizes.md,
    fontWeight: fonts.weights.semiBold,
    color: colors.textPrimary,
  },
  bettingSection: {
    backgroundColor: colors.white,
    margin: dimensions.margin.md,
    borderRadius: dimensions.borderRadius.lg,
    padding: dimensions.padding.lg,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: fonts.sizes.lg,
    fontWeight: fonts.weights.bold,
    color: colors.textPrimary,
    marginBottom: dimensions.margin.md,
  },
  betTypesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: dimensions.spacing.sm,
  },
  betTypeCard: {
    flex: 0.48,
    backgroundColor: colors.gray100,
    borderRadius: dimensions.borderRadius.md,
    padding: dimensions.padding.md,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center', // Center content vertically
    minHeight: 60, // Ensure sufficient height for text
  },
  selectedBetType: {
    backgroundColor: colors.primaryOverlay,
    borderColor: colors.primary,
  },
  betTypeName: {
    fontSize: fonts.sizes.md, // Slightly larger for better readability
    fontWeight: fonts.weights.bold, // Bolder for emphasis
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: dimensions.margin.xs,
  },
  selectedBetTypeName: {
    color: colors.primary,
    fontWeight: fonts.weights.bold,
  },
  betTypeAmount: {
    fontSize: fonts.sizes.sm, // Slightly larger for clarity
    color: colors.textSecondary,
    fontWeight: fonts.weights.medium,
  },
  selectedBetTypeAmount: {
    color: colors.primary,
    fontWeight: fonts.weights.medium,
  },
  amountSection: {
    backgroundColor: colors.white,
    margin: dimensions.margin.md,
    borderRadius: dimensions.borderRadius.lg,
    padding: dimensions.padding.lg,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  quickAmounts: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: dimensions.spacing.sm,
  },
  amountButton: {
    flex: 0.18,
    backgroundColor: colors.gray100,
    borderRadius: dimensions.borderRadius.md,
    paddingVertical: dimensions.padding.sm,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  selectedAmount: {
    backgroundColor: colors.primaryOverlay,
    borderColor: colors.primary,
  },
  amountButtonText: {
    fontSize: fonts.sizes.sm,
    fontWeight: fonts.weights.semiBold,
    color: colors.textPrimary,
  },
  selectedAmountText: {
    color: colors.primary,
  },
  warningSection: {
    backgroundColor: colors.warningLight,
    margin: dimensions.margin.md,
    borderRadius: dimensions.borderRadius.md,
    padding: dimensions.padding.md,
    borderLeftWidth: 4,
    borderLeftColor: colors.warning,
  },
  warningText: {
    fontSize: fonts.sizes.sm,
    color: colors.textPrimary,
    lineHeight: fonts.lineHeights.relaxed * fonts.sizes.sm,
  },
  placeBetSection: {
    margin: dimensions.margin.md,
    marginBottom: dimensions.margin.xl,
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: colors.white,
    borderRadius: dimensions.borderRadius.lg,
    padding: dimensions.padding.lg,
    width: '80%',
    maxWidth: 400,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: fonts.sizes.lg,
    fontWeight: fonts.weights.bold,
    color: colors.textPrimary,
    marginBottom: dimensions.margin.sm,
  },
  modalMessage: {
    fontSize: fonts.sizes.md,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: dimensions.margin.lg,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  modalButton: {
    flex: 1,
    paddingVertical: dimensions.padding.sm,
    borderRadius: dimensions.borderRadius.md,
    alignItems: 'center',
    marginHorizontal: dimensions.margin.xs,
  },
  modalCancelButton: {
    backgroundColor: colors.gray200,
    borderWidth: 1,
    borderColor: colors.border,
  },
  modalConfirmButton: {
    backgroundColor: colors.primary,
  },
  modalButtonText: {
    fontSize: fonts.sizes.md,
    fontWeight: fonts.weights.semiBold,
    color: colors.textPrimary,
  },
});