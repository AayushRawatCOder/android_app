import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f7f9' },

  header: {
    backgroundColor: '#D70F2F',
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems:'flex-end',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    height:90,
  },
  backButton: { flexDirection: 'row',
    alignItems: 'center', paddingRight:5},
  backIcon: { fontSize: 22, color: '#fff' },
  headerTitle: { flex: 1, fontSize: 18, fontWeight: 'bold', color: '#fff' },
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
  activeTab: { backgroundColor: '#D70F2F' },
  tabText: { color: '#fff', fontWeight: 'bold' },

  listItem: { flexDirection: 'row', alignItems: 'center', padding: 15, backgroundColor: '#fff', marginHorizontal: 15, marginVertical: 5, borderRadius: 8 },
  listIcon: { fontSize: 20, marginRight: 10 },
  listText: { fontSize: 15, color: '#333' },

  // Header
  // header: {
  //   flexDirection: 'row',
  //   alignItems: 'center',
  //   backgroundColor: '#d32f2f',
  //   paddingVertical: 14,
  //   paddingHorizontal: 16,
  // },
  // backButton: {
  //   marginRight: 12,
  // },
  // headerTitle: {
  //   flex: 1,
  //   fontSize: 18,
  //   fontWeight: '600',
  //   color: '#fff',
  //   textAlign: 'center',
  // },
  // placeholder: {
  //   width: 22, // keeps header aligned
  // },

  // // Cards
  // card: {
  //   flexDirection: 'row',
  //   alignItems: 'center',
  //   backgroundColor: '#fff',
  //   marginHorizontal: 12,
  //   marginVertical: 6,
  //   borderRadius: 10,
  //   padding: 12,
  //   shadowColor: '#000',
  //   shadowOpacity: 0.08,
  //   shadowOffset: { width: 0, height: 2 },
  //   shadowRadius: 4,
  //   elevation: 3,
  // },
  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#d32f2f',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  // cardTitle: {
  //   fontSize: 15,
  //   fontWeight: '600',
  //   color: '#000',
  //   marginBottom: 2,
  // },
  // cardDescription: {
  //   fontSize: 12,
  //   color: '#555',
  // },
  arrowContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#f2f2f2',
    justifyContent: 'center',
    alignItems: 'center',
  },


});
