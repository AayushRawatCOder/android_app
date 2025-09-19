// src/screens/wallet/WalletScreen/WalletScreen.styles.ts
import { StyleSheet } from 'react-native';
import { colors, fonts, dimensions } from '../../../constants';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { backgroundColor: colors.primary, padding: dimensions.padding.lg, paddingTop: dimensions.padding.xl },
  headerTitle: { fontSize: fonts.sizes.lg, fontWeight: fonts.weights.bold, color: colors.white, textAlign: 'center' },
  content: { flex: 1, padding: dimensions.padding.container },
  balanceCard: { backgroundColor: colors.white, padding: dimensions.padding.lg, borderRadius: dimensions.borderRadius.lg, alignItems: 'center', marginBottom: dimensions.margin.lg },
  balanceLabel: { fontSize: fonts.sizes.md, color: colors.textSecondary },
  balanceAmount: { fontSize: fonts.sizes.xxl, fontWeight: fonts.weights.bold, color: colors.primary },
  quickActions: { flexDirection: 'row' },
  spacing: { width: dimensions.spacing.md },
});