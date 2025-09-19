// src/screens/games/GamesScreen/GamesScreen.styles.ts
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
  headerTitle: {
    fontSize: fonts.sizes.lg,
    fontWeight: fonts.weights.bold,
    color: colors.white,
    textAlign: 'center',
  },
  content: {
    flex: 1,
    padding: dimensions.padding.container,
  },
  section: {
    backgroundColor: colors.white,
    borderRadius: dimensions.borderRadius.lg,
    padding: dimensions.padding.lg,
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
    color: colors.textPrimary,
    marginBottom: dimensions.margin.md,
  },
  gameCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: dimensions.padding.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: dimensions.borderRadius.md,
    marginBottom: dimensions.margin.sm,
    backgroundColor: colors.white,
  },
  gameInfo: {
    flex: 1,
  },
  gameName: {
    fontSize: fonts.sizes.md,
    fontWeight: fonts.weights.bold,
    color: colors.textPrimary,
    marginBottom: dimensions.margin.xs,
  },
  gameDescription: {
    fontSize: fonts.sizes.sm,
    color: colors.textSecondary,
    marginBottom: dimensions.margin.xs,
  },
  minBet: {
    fontSize: fonts.sizes.sm,
    color: colors.primary,
    fontWeight: fonts.weights.medium,
  },
  playButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: dimensions.padding.md,
    paddingVertical: dimensions.padding.sm,
    borderRadius: dimensions.borderRadius.md,
  },
  playButtonText: {
    color: colors.white,
    fontSize: fonts.sizes.sm,
    fontWeight: fonts.weights.bold,
  },
  warningSection: {
    backgroundColor: colors.warningLight,
    padding: dimensions.padding.lg,
    borderRadius: dimensions.borderRadius.md,
    borderLeftWidth: 4,
    borderLeftColor: colors.warning,
  },
  warningTitle: {
    fontSize: fonts.sizes.md,
    fontWeight: fonts.weights.bold,
    color: colors.textPrimary,
    marginBottom: dimensions.margin.sm,
  },
  warningText: {
    fontSize: fonts.sizes.sm,
    color: colors.textPrimary,
    lineHeight: fonts.lineHeights.relaxed * fonts.sizes.sm,
  },
});