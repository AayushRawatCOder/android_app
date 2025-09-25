// src/screens/profile/GameRateScreen/GameRateScreen.styles.ts
import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8F4F0', // Light mint green background
  },
  header: {
    backgroundColor: '#DC2626', // Red header background
    paddingHorizontal: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  backButton: {
    marginRight: 16,
    padding: 4,
  },
  backIcon: {
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  content: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    marginTop: 8,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingVertical: 8,
  },
  rateCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginVertical: 4,
    paddingVertical: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  rateIconContainer: {
    marginRight: 16,
  },
  rateIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#DC2626', // Red background for icon
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#DC2626',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  rupeeSymbol: {
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  rateContent: {
    flex: 1,
    paddingRight: 12,
  },
  rateTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
    lineHeight: 22,
  },
  rateDescription: {
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 18,
    fontWeight: '400',
  },
  arrowContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  rateArrow: {
    fontSize: 20,
    color: '#9CA3AF',
    fontWeight: '300',
  },
  rupeeImage: {
  width: 24,
  height: 24,
  tintColor: '#FFFFFF', // Makes the image white
},
});