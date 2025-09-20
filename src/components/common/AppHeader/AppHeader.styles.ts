// src/components/common/AppHeader/AppHeader.styles.ts
import { StyleSheet, Platform, StatusBar } from 'react-native';

const statusBarHeight = Platform.OS === 'android' ? StatusBar.currentHeight || 24 : 44;

export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    zIndex: 1000,
  },
  statusBarSpacer: {
    height: statusBarHeight,
    backgroundColor: '#FFFFFF',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#FFFFFF',
    minHeight: 70,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  dashboardButton: {
    marginRight: 15,
    padding: 4,
  },
  menuButton: {
    marginRight: 15,
    padding: 8,
  },
  menuIcon: {
    fontSize: 24,
    color: '#333',
    fontWeight: 'bold',
  },
  dashboardGrid: {
    width: 28,
    height: 28,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignContent: 'space-between',
  },
  gridSquare: {
    width: 12,
    height: 12,
    borderRadius: 2,
  },
  logoText: {
    fontSize: 36,
    fontWeight: '900',
    letterSpacing: -1,
  },
  sanaText: {
    color: '#1a1a2e', // Dark navy/black
    fontWeight: '900',
  },
  numberText: {
    color: '#E91E63', // Red color matching design
    fontWeight: '900',
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  balanceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 2.5,
    borderColor: '#E91E63',
    borderRadius: 30,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 15,
    minWidth: 100,
  },
  walletIconContainer: {
    marginRight: 8,
  },
  walletIcon: {
    fontSize: 18,
    color: '#E91E63',
  },
  balanceText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    letterSpacing: 0.5,
  },
  notificationButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#E91E63',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#E91E63',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  bellIcon: {
    fontSize: 22,
    color: '#FFFFFF',
  },
});