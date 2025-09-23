import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f7f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#d32f2f',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  backButton: {
    marginRight: 10,
  },
  backIcon: {
    color: '#fff',
    fontSize: 18,
  },
  headerTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    textAlign: 'center',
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
