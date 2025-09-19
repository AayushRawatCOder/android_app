// src/screens/games/BidHistoryScreen/BidHistoryScreen.styles.ts
import { StyleSheet } from 'react-native';
import { colors, fonts, dimensions } from '../../../constants';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { backgroundColor: colors.primary, padding: dimensions.padding.lg },
  backButton: { color: colors.white, fontSize: fonts.sizes.lg, fontWeight: fonts.weights.bold },
  filterContainer: { backgroundColor: colors.white, paddingVertical: dimensions.padding.md, paddingHorizontal: dimensions.padding.container },
  filterButton: { paddingHorizontal: dimensions.padding.md, paddingVertical: dimensions.padding.sm, marginRight: dimensions.margin.sm, borderRadius: dimensions.borderRadius.lg, backgroundColor: colors.gray100 },
  selectedFilter: { backgroundColor: colors.primary },
  filterText: { fontSize: fonts.sizes.sm, fontWeight: fonts.weights.medium, color: colors.textPrimary },
  selectedFilterText: { color: colors.white },
  listContainer: { padding: dimensions.padding.container },
  bidCard: { backgroundColor: colors.white, borderRadius: dimensions.borderRadius.lg, padding: dimensions.padding.lg, marginBottom: dimensions.margin.md, elevation: 2, shadowColor: colors.black, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
  bidHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: dimensions.margin.md },
  gameName: { fontSize: fonts.sizes.md, fontWeight: fonts.weights.bold, color: colors.textPrimary, flex: 1 },
  statusBadge: { paddingHorizontal: dimensions.padding.sm, paddingVertical: dimensions.padding.xs, borderRadius: dimensions.borderRadius.sm },
  statusText: { fontSize: fonts.sizes.xs, fontWeight: fonts.weights.bold, color: colors.white },
  bidDetails: { gap: dimensions.spacing.sm },
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  detailLabel: { fontSize: fonts.sizes.sm, color: colors.textSecondary },
  detailValue: { fontSize: fonts.sizes.sm, fontWeight: fonts.weights.medium, color: colors.textPrimary },
});
