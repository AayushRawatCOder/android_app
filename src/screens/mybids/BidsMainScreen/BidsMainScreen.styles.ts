import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#D2042D',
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
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  illusImage: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
   illusImage2: {
    width: 25,
    height: 25,
    resizeMode: 'contain',
    marginRight:5
  },
  headerIconText: {
    fontSize: 16,
    color: '#FFFFFF',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 400,
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  balanceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#FFFFFF',
  },
  balanceIcon: {
    fontSize: 14,
    color: '#FFFFFF',
  },
  balanceText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  tabContainer: {
    backgroundColor: '#f0ececff',
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    borderRadius:20,
    marginTop:40,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: '#D2042D',
    color:'#FFFFFF'
  },
  tabText: {
  fontSize: 14,
  fontWeight: '600',
  color: '#000000ff', 
},
activeTabText: {
  color: '#fffefeff', 
},
  content: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  categoriesContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 80,
  },
  categoryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  categoryIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#D2042D',
  },
  cardImage: {
  width: 24, 
  height: 24,
  resizeMode: 'contain', 
},
  categoryIconText: {
    fontSize: 20,
    color: '#FFFFFF',
  },
  categoryContent: {
    flex: 1,
    paddingLeft: 12,
  },
  categoryTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
  },
  categorySubtitle: {
    fontSize: 12,
    color: '#666',
    lineHeight: 16,
  },
arrowContainer: {
  width: 25,
  height: 25,
  borderRadius: 18,
  backgroundColor: '#DAD7DF',
  justifyContent: 'center',
  alignItems: 'center',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.08,
  shadowRadius: 3,
  elevation: 3,
},
arrowIcon: {
  fontSize: 18,
  color: '#0C0A1A',
},

  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 8,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  footerItem: {
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#666',
  },
  activeFooterText: {
    color: '#D2042D',
  },
});