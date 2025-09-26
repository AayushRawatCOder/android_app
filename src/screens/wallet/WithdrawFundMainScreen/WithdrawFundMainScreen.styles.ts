// import { StyleSheet } from 'react-native';

// export const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#F5F5F5',
//   },
  
//  header: {
//   backgroundColor: '#D70F2F',
//   paddingHorizontal: 16,
//   paddingVertical: 12,
//   flexDirection: 'row',
//   alignItems: 'flex-end',
//   shadowColor: '#000',
//   shadowOffset: { width: 0, height: 2 },
//   shadowOpacity: 0.1,
//   shadowRadius: 4,
//   elevation: 3,
//   height: 80,
// },
// backButton: {
//   display:'flex',
//   flexDirection:'row',
//   alignItems:'center'
// },
// backButtonText: {
//   fontSize: 20,
//   color: '#FFFFFF',
//   fontWeight: 'bold',
//   marginLeft: 4,
// },
// headerTitle: {
//   fontSize: 18,
//   fontWeight: 'bold',
//   color: '#FFFFFF',
//   letterSpacing: 1,
//   flex: 1,
//   marginLeft:8
// },
// historyButton: {
//   width: 40,
//   height: 40,
//   justifyContent: 'center',
//   alignItems: 'center',
//   marginLeft:-40
// },
// historyButtonText: {
//   width:30,
//   height:30
// },
//   content: {
//     flex: 1,
//     paddingHorizontal: 20,
//     paddingTop: 20,
//   },

//   userInfo: {
//     marginTop:20,
//     width:370,
//     borderRadius:10,
//     backgroundColor: '#FFFFFF',
//     paddingHorizontal: 16,
//     paddingVertical: 16,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 8,
//   },
//   userDetails: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   userAvatar: {
//     width: 48,
//     height: 48,
//     borderRadius: 10,
//     backgroundColor: '#D70F2F',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: 12,
//   },
//   userAvatarText: {
//     fontSize: 20,
//     color: '#FFFFFF',
//   },
//   userTextContainer: {
//     justifyContent: 'center',
//   },
//   userName: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: '#333',
//     marginBottom: 2,
//   },
//   userPhone: {
//     fontSize: 13,
//     color: '#666',
//   },
//  balanceContainer: {
//   flexDirection: 'row',
//   alignItems: 'center',
//   paddingHorizontal: 12,
//   paddingVertical: 6,
//   borderWidth: 1, 
//   borderColor: '#D32F2F',
//   borderRadius:20
// },
//    walletIconContainer: {
//     marginRight: 6,
//     width: 28,
//     height: 28,
//     borderRadius: 14,
//     backgroundColor: '#D32F2F',
//     justifyContent: 'center',
//     alignItems: 'center',
//     elevation: 2,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.18,
//     shadowRadius: 3,
//   },  
//   illusImage: {
//     width: 18,
//     height: 18,
//     resizeMode: 'contain',
//   },
//   balanceIcon: {
//     fontSize: 14,
//     color: '#FFFFFF',
//     marginRight: 4,
//   },
//   balanceText: {
//     fontSize: 14,
//     fontWeight: 'bold',
//     color: '#000',
//   },
//   userBalance: {
//     fontSize: 16,
//     color: '#FFFFFF',
//     fontWeight: 'bold',
//   },

//   bankSection: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: 12,
//     padding: 20,
//     marginBottom: 20,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 8,
//     marginTop:20
//   },
//   bankHeader: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   bankIcon: {
//     backgroundColor: '#D70F2F',
//     borderRadius: 25,
//     width: 50,
//     height: 50,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: 15,
//   },
//   bankIconText: {
//     fontSize: 24,
//     color: '#FFFFFF',
//   },
//   bankDetails: {
//     flex: 1,
//   },
//   bankName: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#000',
//   },
//   editIcon: {
//     padding: 5,
//   },
//   editIconText: {
//     width:20,
//     height:20
//   },
//   bankAccountColumn: {
//     flex: 1,
//   },
//   accountLabel: {
//     fontSize: 12,
//     color: '#999',
//     marginBottom: 5,
//   },
//   ifscLabel: {
//     fontSize: 12,
//     color: '#999',
//     marginBottom: 5,
//     textAlign: 'right',
//   },
//   accountNumber: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#000',
//   },
//   ifscCode: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#000',
//     textAlign: 'right',
//   },
//   amountInputContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#FFFFFF',
//     borderRadius: 12,
//     minHeight: 60,
//     paddingHorizontal: 20,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 8,
//   },
//   rupeeContainer: {
//     backgroundColor: '#D70F2F',
//     borderRadius: 25,
//     width: 40,
//     height: 40,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: 15,
//   },
//   rupeeSymbol: {
//     fontSize: 18,
//     color: '#FFFFFF',
//     fontWeight: 'bold',
//   },
//   amountInput: {
//     flex: 1,
//     fontSize: 16,
//     color: '#000',
//     paddingVertical: 0,
//     height: 40,
//   },

//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0, 0, 0, 0.5)',
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingHorizontal: 20,
//   },
//   modalContent: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: 15,
//     width: '100%',
//     maxWidth: 400,
//     maxHeight: '80%',
//     overflow: 'hidden',
//   },
//   modalHeader: {
//     backgroundColor: '#D70F2F',
//     paddingVertical: 15,
//     alignItems: 'center',
//   },
//   modalTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#FFFFFF',
//   },
//   modalBody: {
//     paddingHorizontal: 20,
//     paddingVertical: 15,
//     maxHeight: 400,
//   },
//   policyItem: {
//     flexDirection: 'row',
//     alignItems: 'flex-start',
//     marginBottom: 15,
//   },
//   policyIcon: {
//     fontSize: 14,
//     marginRight: 10,
//     marginTop: 2,
//   },
//   policyText: {
//     flex: 1,
//     fontSize: 14,
//     lineHeight: 20,
//     color: '#333',
//   },
//   acceptButton: {
//     backgroundColor: '#D70F2F',
//     marginHorizontal: 20,
//     marginVertical: 20,
//     paddingVertical: 12,
//     borderRadius: 25,
//     alignItems: 'center',
//   },
//   acceptButtonText: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   mergedContainer: {
//     backgroundColor: 'white',
//     marginHorizontal: 16,
//     marginVertical: 8,
//     borderRadius: 8,
//     padding: 12,
//   },
  
//   bankAccountContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     paddingBottom: 12,
//   },
  
//   separator: {
//     height: 1,
//     backgroundColor: '#e0e0e0',
//   },
  
//   amountSection: {
//     paddingTop: 12,
//   },
//   withdrawButton:{

//   }
// });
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
    alignItems: 'flex-end',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    height: 80,
  },
  backButton: {
    display:'flex',
    flexDirection:'row',
    alignItems:'center'
  },
  backButtonText: {
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginLeft: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 1,
    flex: 1,
    marginLeft:8
  },
  historyButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft:-40
  },
  historyButtonText: {
    width:30,
    height:30
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  userInfo: {
    marginTop:20,
    width:370,
    borderRadius:10,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 8,
  },
  userDetails: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userAvatar: {
    width: 48,
    height: 48,
    borderRadius: 10,
    backgroundColor: '#D70F2F',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  userAvatarText: {
    fontSize: 20,
    color: '#FFFFFF',
  },
  userTextContainer: {
    justifyContent: 'center',
  },
  userName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 2,
  },
  userPhone: {
    fontSize: 13,
    color: '#666',
  },
  balanceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1, 
    borderColor: '#D32F2F',
    borderRadius:20
  },
  walletIconContainer: {
    marginRight: 6,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#D32F2F',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.18,
    shadowRadius: 3,
  },  
  
  illusImage: {
    width: 18,
    height: 18,
    resizeMode: 'contain',
  },
  balanceIcon: {
    fontSize: 14,
    color: '#FFFFFF',
    marginRight: 4,
  },
  balanceText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000',
  },
  userBalance: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  bankSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 8,
    marginTop:20
  },
  bankHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  bankIcon: {
    backgroundColor: '#D70F2F',
    borderRadius: 25,
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  bankIconText: {
    fontSize: 24,
    color: '#FFFFFF',
  },
  bankDetails: {
    flex: 1,
  },
  bankName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  editIcon: {
    padding: 5,
  },
  editIconText: {
    width:20,
    height:20
  },

  // Merged Container Styles
  mergedContainer: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 12,
    marginVertical: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  bankAccountRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  bankAccountColumn: {
    flex: 1,
  },
  accountLabel: {
    fontSize: 14,
    color: "#666",
  },
  accountNumber: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
  },
  ifscLabel: {
    fontSize: 14,
    color: "#666",
  },
  ifscCode: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
  },
  divider: {
    height: 1,
    backgroundColor: "#ddd",
    marginVertical: 10,
  },
  amountInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    minHeight: 60,
    paddingHorizontal: 20,
    borderWidth:2,
    marginTop:20
  },
  rupeeContainer: {
    backgroundColor: '#D70F2F',
    borderRadius: 25,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  rupeeSymbol: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  
  amountInput: {
    flex: 1,
    fontSize: 16,
    color: "#000",
    paddingVertical: 6,
  },

  // Additional styles from the second set that might be needed
  separator: {
    height: 1,
    backgroundColor: '#e0e0e0',
  },
  amountSection: {
    paddingTop: 12,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    width: '100%',
    maxWidth: 400,
    maxHeight: '80%',
    overflow: 'hidden',
  },
  modalHeader: {
    backgroundColor: '#D70F2F',
    paddingVertical: 15,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  modalBody: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    maxHeight: 400,
  },
  policyItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  policyIcon: {
    fontSize: 14,
    marginRight: 10,
    marginTop: 2,
  },
  policyText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    color: '#333',
  },
  acceptButton: {
    backgroundColor: '#D70F2F',
    marginHorizontal: 20,
    marginVertical: 20,
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: 'center',
  },
  acceptButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  withdrawButton: {
    // Add your withdraw button styles here
  }
});