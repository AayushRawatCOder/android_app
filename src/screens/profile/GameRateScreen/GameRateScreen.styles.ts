// src/screens/profile/GameRateScreen/GameRateScreen.styles.ts
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#D70F2F',
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems:'flex-end',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    height:90,
  },
  backButton: {
    flexDirection: 'row',
    // alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 400,
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  backIcon: {
    color: '#FFFFFF',
    fontSize: 20,
    marginRight: 8,
    fontWeight: 'bold',
  },
  backText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  ratesList: {
    gap: 15,
  },
  rateCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  rateIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#D70F2F',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  rateIconText: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  rateContent: {
    flex: 1,
  },
  rateTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  rateDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  rateValueContainer: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  rateValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#D70F2F',
    marginRight: 8,
  },
  rateArrow: {
    fontSize: 20,
    color: '#999',
    fontWeight: 'bold',
  },
});