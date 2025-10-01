
import { StyleSheet, Platform, StatusBar } from 'react-native';

const shadow = {
  elevation: 4,
  shadowColor: '#000000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.12,
  shadowRadius: 6,
};

export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',

    ...shadow,
    zIndex: 1000,
  },

  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
    minHeight: 64,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
  },
  dashboardButton: {
    marginRight: 10,
    padding: 8,
    borderRadius: 10,
    backgroundColor: '#767678ff',
  },
  menuButton: {
    marginRight: 10,
    padding: 8,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
  },
  dashboardGrid: {
    width: 24,
    height: 24,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignContent: 'space-between',
  },
  gridSquare: {
    width: 10,
    height: 10,
    borderRadius: 3,
  },
  logoImage: {
    width: 118,
    height: 30,
  },
  illusImage: {
    width: 18,
    height: 18,
    resizeMode: 'contain',

  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  balanceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F6F7',
    borderRadius: 18,
    paddingHorizontal: 8,
    paddingVertical: 6,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#E6E7EB',
  },
  walletIconContainer: {
    marginRight: 6,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#D32F2F',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.18,
    shadowRadius: 3,
  },
  balanceText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
    letterSpacing: 0.2,
  },
  notificationButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#D32F2F',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  taglineWrap: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingBottom: 10,
  },
  taglineText: {
    fontSize: 14,
    color: '#D32F2F',
    fontWeight: '700',
    marginLeft:10

  },
});
