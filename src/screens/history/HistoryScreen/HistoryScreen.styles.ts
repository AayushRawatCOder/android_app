// src/screens/history/HistoryScreen/HistoryScreen.styles.ts
import { StyleSheet } from 'react-native';
import { colors, fonts, dimensions } from '../../../constants';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { backgroundColor: colors.primary, padding: dimensions.padding.lg, paddingTop: dimensions.padding.xl },
  headerTitle: { fontSize: fonts.sizes.lg, fontWeight: fonts.weights.bold, color: colors.white, textAlign: 'center' },
  content: { flex: 1, padding: dimensions.padding.container },
  historyCard: { backgroundColor: colors.white, padding: dimensions.padding.md, borderRadius: dimensions.borderRadius.md, marginBottom: dimensions.margin.sm, flexDirection: 'row', justifyContent: 'space-between' },
  historyType: { fontSize: fonts.sizes.md, fontWeight: fonts.weights.medium },
  historyAmount: { fontSize: fonts.sizes.md, color: colors.primary },
  historyStatus: { fontSize: fonts.sizes.sm, color: colors.textSecondary },
});