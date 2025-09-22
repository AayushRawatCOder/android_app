import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f7f9' },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#c8102e',
    padding: 15,
  },
  backButton: { padding: 5 },
  backIcon: { fontSize: 22, color: '#fff' },
  headerTitle: { flex: 1, textAlign: 'center', fontSize: 18, fontWeight: 'bold', color: '#fff' },
  placeholder: { width: 30 },

  card: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginVertical: 8,
    padding: 15,
    borderRadius: 10,
    elevation: 3,
  },
  cardTitle: { fontSize: 16, fontWeight: '600', marginBottom: 5, color: '#222' },
  cardDescription: { fontSize: 13, color: '#555' },

  tabRow: { flexDirection: 'row', margin: 15, borderRadius: 20, overflow: 'hidden', backgroundColor: '#eee' },
  tabButton: { flex: 1, padding: 10, alignItems: 'center' },
  activeTab: { backgroundColor: '#c8102e' },
  tabText: { color: '#fff', fontWeight: 'bold' },

  listItem: { flexDirection: 'row', alignItems: 'center', padding: 15, backgroundColor: '#fff', marginHorizontal: 15, marginVertical: 5, borderRadius: 8 },
  listIcon: { fontSize: 20, marginRight: 10 },
  listText: { fontSize: 15, color: '#333' },
});
