// src/screens/auth/ChangeMPINScreen/ChangeMPINScreen.styles.ts
import { StyleSheet } from 'react-native';
import { colors, fonts, dimensions } from '../../../constants';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  content: {
    flex: 1,
    paddingHorizontal: dimensions.padding.container,
    paddingVertical: dimensions.padding.xl,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: dimensions.margin.xxl,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: dimensions.margin.lg,
  },
  icon: {
    fontSize: 32,
    color: colors.primary,
  },
  title: {
    fontSize: fonts.sizes.lg,
    fontWeight: fonts.weights.bold,
    color: colors.primary,
    letterSpacing: 1,
    marginBottom: dimensions.margin.md,
  },
  subtitle: {
    fontSize: fonts.sizes.md,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: fonts.lineHeights.relaxed * fonts.sizes.md,
  },
  formContainer: {
    gap: dimensions.spacing.xl,
  },
  inputContainer: {
    alignItems: 'center',
    gap: dimensions.spacing.sm,
  },
  inputLabel: {
    fontSize: fonts.sizes.md,
    fontWeight: fonts.weights.medium,
    color: colors.textPrimary,
  },
  mpinInput: {
    width: 200,
    height: 60,
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: dimensions.borderRadius.md,
    fontSize: fonts.sizes.xl,
    fontWeight: fonts.weights.bold,
    textAlign: 'center',
    letterSpacing: 8,
    backgroundColor: colors.white,
    color: colors.textPrimary,
  },
  buttonContainer: {
    marginTop: dimensions.margin.lg,
  },
});