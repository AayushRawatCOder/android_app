import { StyleSheet,Dimensions } from 'react-native';
const screenWidth = Dimensions.get('window').width;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
    headerImage: {
    width: screenWidth, // Full width
    // height: 150,        // Adjust as needed
    // borderRadius: 10,   // Optional, adds rounded corners
  },
  
  // Header Styles
  headerContainer: {
    paddingBottom: 10,
  },
  header: {
  backgroundColor: '#D70F2F',
  paddingHorizontal: 16,
  paddingVertical: 12,
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'flex-end',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 4,
  elevation: 3,
  height: 80,
  },
  backButton: {
    flex: 1,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  backIcon: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  notificationIcon: {
    padding: 8,
  },
  bellIcon: {
    width:20,
    height:20
  },

  // Banner Styles
  bannerContainer: {
    backgroundColor: '#E53E3E',
    paddingHorizontal: 16,
    paddingBottom: 15,
  },
  banner: {
    backgroundColor: 'linear-gradient(135deg, #FF6B35, #F7931E)',
    borderRadius: 12,
    overflow: 'hidden',
    minHeight: 100,
  },
  bannerImage: {
    borderRadius: 12,
  },
  bannerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: 'rgba(255, 107, 53, 0.9)', // Orange gradient overlay
  },
  bannerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  giftIcon: {
    marginRight: 12,
  },
  giftEmoji: {
    fontSize: 32,
  },
  bannerTextContainer: {
    flex: 1,
  },
  bannerText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  bannerSubtext: {
    color: '#FFE4B5',
    fontSize: 14,
    fontWeight: '500',
  },
  bannerRight: {
    alignItems: 'center',
  },
  coinsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: 60,
  },
  coinEmoji: {
    fontSize: 20,
    margin: 2,
  },

  // Tabs Styles
  tabsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
    width:'100%'
  },
  tabsWrapper: {
    flexDirection: 'row',
    flex: 1,
  },
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginRight: 8,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
  },
  activeTab: {
    backgroundColor: '#E53E3E',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666666',
  },
  activeTabText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  timerIcon: {
    padding: 4,
  },
  timerText: {
    width:28,
    height:28,
  },

  // Content Styles
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    marginTop: 20,
    marginBottom: 12,
  },

  // Offer Card Styles
  offersContainer: {
    gap: 12,
  },
  offerCard: {
    borderRadius: 12,
    marginBottom: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  offerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  offerHeaderLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  offerType: {
    fontSize: 16,
    fontWeight: '600',
    marginRight: 8,
    marginBottom: 4,
    color:'#fff'
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  statusText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  percentageContainer: {
    alignItems: 'flex-end',
  },
  offerPercentage: {
    fontSize: 32,
    fontWeight: 'bold',
    lineHeight: 36,
  },
  offerContent: {
    marginTop: 8,
  },
  offerDescription: {
    fontSize: 14,
    color: '#fff',
    marginBottom: 8,
    lineHeight: 18,
  },
  offerDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  offerAmount: {
    fontSize: 12,
    color: '#fff',
    fontWeight: '500',
  },
  offerActions: {
    alignItems: 'flex-end',
  },
  claimButton: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 15,
    minWidth: 80,
    alignItems: 'center',
  },
  claimButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },

  // Claimed Offer Card Styles
  claimedOfferCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  claimedHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  claimedDate: {
    fontSize: 12,
    color: '#888888',
  },
  claimedBadge: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  claimedText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  claimedAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 4,
  },
  claimedTransaction: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 12,
  },
  claimedActions: {
    alignItems: 'flex-end',
  },
  expiredButton: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  expiredText: {
    color: '#888888',
    fontSize: 12,
  },

  // More Offers Styles
  moreOffersSection: {
    marginBottom: 20,
  },
  vipSection: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  vipIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  vipContent: {
    flex: 1,
  },
  vipTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 2,
  },
  vipDescription: {
    fontSize: 12,
    color: '#888888',
  },
  viewButton: {
    backgroundColor: '#E53E3E',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 15,
  },
  viewButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  audioSection: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  playButton: {
    marginRight: 12,
  },
  playIcon: {
    fontSize: 20,
  },
  audioText: {
    fontSize: 14,
    color: '#333333',
    fontWeight: '500',
  },

  // Terms Styles
  termsSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  termItem: {
    fontSize: 12,
    color: '#666666',
    lineHeight: 18,
    marginBottom: 4,
  },

  // Spacing
  bottomSpacing: {
    height: 20,
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 8,
    width: '80%',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalHeader: {
    backgroundColor: '#D70F2F',
    padding: 10,
    alignItems: 'center',
  },
  modalTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  modalBody: {
    padding: 15,
  },
  modalDescription: {
    color: '#000',
    fontSize: 14,
    lineHeight: 20,
  },
  okButton: {
    backgroundColor: '#D70F2F',
    padding: 10,
    alignItems: 'center',
    borderRadius: 20,
    margin: 15,
    width: '50%',
    alignSelf: 'center',
  },
  okButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});