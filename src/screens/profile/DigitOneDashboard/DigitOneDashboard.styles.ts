// src/screens/profile/DigitOneDashboard/DigitOneDashboard.styles.ts
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  
  // Header Styles
  header: {
    backgroundColor: '#dc3545',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingTop: 20,
  },
  
  backIcon: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  
  headerTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    flex: 1,
  },
  
  balance: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 15,
  },
  
  // Tabs Styles
  tabs: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingHorizontal: 8,
    paddingVertical: 8,
    justifyContent: 'space-around',
  },
  
  tab: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'transparent',
    minWidth: 70,
    alignItems: 'center',
  },
  
  activeTab: {
    backgroundColor: '#dc3545',
  },
  
  tabText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  
  activeTabText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  
  // Content Styles
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  
  // Game Card Styles
  gameCard: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 8,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  
  gameLeft: {
    flex: 1,
  },
  
  gameTime: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#dc3545',
    marginBottom: 4,
  },
  
  gameStatus: {
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 4,
  },
  
  closedStatus: {
    color: '#666',
  },
  
  runningStatus: {
    color: '#28a745',
  },
  
  bidTime: {
    fontSize: 11,
    color: '#666',
  },
  
  gameRight: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  numberCircle: {
    width: 40,
    height: 40,
    backgroundColor: '#333',
    color: '#fff',
    textAlign: 'center',
    textAlignVertical: 'center',
    borderRadius: 20,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    lineHeight: 40,
  },
  
  playButton: {
    backgroundColor: '#28a745',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 15,
    minWidth: 60,
    alignItems: 'center',
  },
  
  playText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
   rowLeft: {
    flex: 1,
  },
  rowRight: {
    alignItems: "flex-end",
  },
   timeText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  statusText: {
    fontSize: 14,
    marginBottom: 4,
  },
  lastBid: {
    fontSize: 12,
    color: "#666",
    marginBottom: 8,
  },
    playBtn: {
    backgroundColor: "#3b82f6",
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 16,
      color: "#fff",
  fontWeight: "600",
  fontSize: 14,
  },
  playBtnContainer: {
  marginTop: 5,
  backgroundColor: "#4CAF50",
  paddingVertical: 6,
  paddingHorizontal: 12,
  borderRadius: 20,
},

});