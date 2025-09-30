import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f7f9' },

header: {
  backgroundColor: '#D70F2F',
  paddingHorizontal: 16,
  paddingVertical: 12,
  flexDirection: 'row', 
  alignItems: 'flex-end', 
  justifyContent: 'flex-start', 
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 4,
  elevation: 3,
  height: 90,
},

  backButton: { flexDirection: 'row', alignItems: 'flex-end' },
  backIcon: { fontSize: 24, color: '#fff', fontWeight:'bold' },
  headerTitle: { flex: 1, fontSize: 20, fontWeight: 'bold', color: '#fff', marginLeft:10 },
  placeholder: { width: 24 },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
    elevation: 2,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#D70F2F',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  cardTitle: { fontSize: 16, fontWeight: '600', color: '#222', marginBottom: 4 },
  cardDescription: { fontSize: 13, color: '#666' },
  arrowContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrowIcon: { fontSize: 20, color: '#000' },
});