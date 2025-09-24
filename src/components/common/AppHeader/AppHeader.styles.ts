// src/components/common/AppHeader/AppHeader.styles.ts
import { StyleSheet, Platform, StatusBar } from 'react-native';

const statusBarHeight = Platform.OS === 'android' ? StatusBar.currentHeight || 24 : 44;

export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#E8ECEF',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    zIndex: 1000,
  },
  statusBarSpacer: {
    backgroundColor: '#E8ECEF',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#E8ECEF',
    minHeight: 60,
  },
   illusImage: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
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
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: -1,
  },
  sanaText: {
    color: '#1a1a2e', // Dark navy/black
    fontWeight: '900',
  },
  numberText: {
    color: '#E91E63', // Red color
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
    borderWidth: 2,
    borderColor: '#E91E63',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 10,
  },
  walletIconContainer: {
    marginRight: 8,
  },
  walletIcon: {
    fontSize: 18,
    color: '#E91E63',
  },
  balanceText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#E91E63',
    letterSpacing: 0.5,
  },
  notificationButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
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
    fontSize: 18,
    color: '#FFFFFF',
  },
});