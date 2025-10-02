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
    width: 15,
    height: 25,
    resizeMode: 'contain',
    marginRight:5
  },
  headerIconText: {
    fontSize: 16,
    color: '#FFFFFF',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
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
    width:70
  },
  balanceIcon: {
    fontSize: 14,
    color: '#FFFFFF',
  },
  balanceText: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  bannerContainer: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  bannerText: {
    color: '#DC143C',
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    marginTop: 8,
    marginHorizontal: 16,
    borderRadius: 25,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 22,
  },
  activeTab: {
    backgroundColor: '#1A1A2E',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666666',
  },
  activeTabText: {
    color: '#FFFFFF',
  },
//   gameTypesContainer: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     marginHorizontal: 16,
//     marginTop: 12,
//     gap: 8,
//   },
//   gameTypeCard: {
//     backgroundColor: '#DC143C',
//     width: '48%',
//     borderRadius: 8,
//     paddingVertical: 12,
//     alignItems: 'center',
//     marginBottom: 8,
//   },
//   gameTypeTitle: {
//     color: '#FFFFFF',
//     fontSize: 13,
//     fontWeight: '600',
//     marginBottom: 4,
//   },
//   gameTypeValue: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  gameCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  leftSection: {
    flex: 1,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  infoIcon: {
    fontSize: 16,
    color: '#999999',
    marginRight: 6,
  },
  gameTime: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#DC143C',
  },
  gameStatus: {
    fontSize: 12,
    fontWeight: '600',
  },
  closedStatusText: {
    color: '#DC143C',
  },
  runningStatusText: {
    color: '#00C853',
  },
  centerSection: {
    flex: 1,
    alignItems: 'center',
  },
  numberBadge: {
    backgroundColor: '#2D2D3D',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 4,
  },
  gameNumber: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  lastBid: {
    fontSize: 10,
    color: '#999999',
  },
  rightSection: {
    alignItems: 'flex-end',
  },
  playBtn: {
    backgroundColor: '#00E676',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    gap: 6,
  },
  disabledBtn: {
    backgroundColor: '#CCCCCC',
  },
  playIcon: {
    color: '#FFFFFF',
    fontSize: 12,
  },
  playText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  gameTypesContainer: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  justifyContent: 'space-between',
  paddingHorizontal: 12,
  marginBottom: 12,
},

gameTypeCard: {
  width: '48%',
  borderRadius: 10,
  overflow: 'hidden',
  backgroundColor: '#FFFFFF',
  marginBottom: 12,
  elevation: 3,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.1,
  shadowRadius: 2,
},

cardTop: {
  backgroundColor: '#D70F2F',
  paddingVertical: 10,
  alignItems: 'center',
},

cardBottom: {
  backgroundColor: '#FFFFFF',
  paddingVertical: 8,
  alignItems: 'center',
},

gameTypeTitle: {
  color: '#FFFFFF',
  fontSize: 14,
  fontWeight: '600',
},

gameTypeValue: {
  color: '#000000',
  fontSize: 15,
  fontWeight: '600',
},

});