import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f7f5',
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
    marginRight: 10,
  },
  backIcon: {
    color: '#fff',
    fontSize: 20,
    fontWeight:'bold'
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  placeholder: {
    width: 20,
  },
  content: {
    flex: 1,
    padding: 12,
  },
  rateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  rateName: {
    fontSize: 14,
    color: '#333',
  },
  rateValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },
});
