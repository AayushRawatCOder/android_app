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
    paddingVertical: dimensions.padding.md,
    paddingHorizontal: dimensions.padding.md,
    height: 64,
  },
  backButton: {
    padding: dimensions.padding.sm,
  },
  headerTitle: {
    fontSize: fonts.sizes.lg,
    fontWeight: fonts.weights.bold,
    color: colors.white,
    textTransform: 'uppercase',
    flex: 1,
    textAlign: 'center',
  },
  content: {
    flex: 1,
    padding: dimensions.padding.md,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: dimensions.borderRadius.lg,
    marginBottom: dimensions.margin.lg,
    shadowColor: colors.black,
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 4,
  },
  cardTitle: {
    backgroundColor: colors.primary,
    color: colors.white,
    fontWeight: fonts.weights.semiBold,
    paddingVertical: dimensions.padding.sm,
    paddingHorizontal: dimensions.padding.md,
    borderTopLeftRadius: dimensions.borderRadius.lg,
    borderTopRightRadius: dimensions.borderRadius.lg,
    fontSize: fonts.sizes.md,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: dimensions.padding.sm,
    paddingHorizontal: dimensions.padding.md,
    borderBottomWidth: 1,
    borderColor: colors.borderLight,
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  rowText: {
    fontSize: fonts.sizes.md,
    color: colors.textPrimary,
    flex: 1,
  },
  expandHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingVertical: dimensions.padding.sm,
    paddingHorizontal: dimensions.padding.md,
    borderTopLeftRadius: dimensions.borderRadius.lg,
    borderTopRightRadius: dimensions.borderRadius.lg,
  },
  expandTitle: {
    fontSize: fonts.sizes.md,
    fontWeight: fonts.weights.semiBold,
    color: colors.white,
  },
  expandIcon: {
    fontSize: fonts.sizes.md,
    color: colors.white,
  },
});
