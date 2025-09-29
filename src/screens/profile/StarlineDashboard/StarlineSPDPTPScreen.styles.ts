import { StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  // Header Styles
  header: {
    backgroundColor: "#DC143C", // Red header
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    height: 60,
  },
  backIcon: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "bold",
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
    flex: 1,
    textAlign: "center",
    marginLeft: -40, // Compensate for back button and balance
  },
  balance: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
  },

  // Content Styles
  content: {
    flex: 1,
    backgroundColor: "#F8F8F8",
  },

  // Points Section
  pointsSection: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 16,
    marginTop: 20,
    borderRadius: 8,
    padding: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  pointsInput: {
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: "#333",
    backgroundColor: "#FFFFFF",
  },

  // Number Grid Styles
  numberGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    paddingHorizontal: 16,
    paddingTop: 30,
    gap: 12,
  },
  numberButton: {
    width: (width - 80) / 5, // 5 buttons per row with margins
    height: 60,
    backgroundColor: "#DC143C", // Red background for all buttons
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  selectedNumber: {
    backgroundColor: "#B71C1C", // Darker red when selected
    elevation: 4,
    shadowOpacity: 0.3,
  },
  numberText: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "bold",
  },
  selectedNumberText: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "bold",
  },

  // Alternative Number Grid Styles (commented out but kept for reference)
  // numberGrid: {
  //   flexDirection: 'row',
  //   flexWrap: 'wrap',
  //   justifyContent: 'center',
  //   marginTop: 10,
  // },
  // numberButton: {
  //   width: '20%', // 5 numbers per row
  //   aspectRatio: 1, // keeps it square
  //   justifyContent: 'center',
  //   alignItems: 'center',
  //   marginVertical: 5,
  // },
  // numberText: {
  //   fontSize: 18,
  //   fontWeight: '600',
  //   color: '#000',
  // },
  // selectedNumber: {
  //   backgroundColor: '#D70F2F',
  //   borderRadius: 8,
  // },
  // selectedNumberText: {
  //   color: '#FFFFFF',
  // },

  // Bottom Section
  bottomSection: {
    backgroundColor: "#FFFFFF",
    paddingTop: 12,
    paddingHorizontal: 16,
    paddingBottom: 20,
    borderTopWidth: 1,
    borderTopColor: "#E0E0E0",
  },

  // Tabs Styles
  tabs: {
    flexDirection: "row",
    marginBottom: 16,
    backgroundColor: "#F5F5F5",
    borderRadius: 4,
    padding: 2,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    borderRadius: 4,
  },
  activeTab: {
    backgroundColor: "#FFFFFF",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  tabText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#666",
  },
  activeTabText: {
    color: "#333",
    fontWeight: "600",
  },

  // Submit Button
  submitButton: {
    backgroundColor: "#DC143C",
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  submitText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
    letterSpacing: 0.5,
  },

  // ===== ADDITIONS/MODIFICATIONS FOR SINGLE PANA SCREEN =====

  // Wallet Box (for header)
  walletBox: {
    backgroundColor: "#B71C1C",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  walletText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 14,
  },

  // Back Arrow
  backArrow: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },

  // Type Checkboxes (SP, DP, TP)
  typeContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginBottom: 20,
    backgroundColor: 'transparent',
    padding: 16,
    borderRadius: 0,
    shadowOpacity: 0,
    elevation: 0,
  },
  typeCheckbox: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    marginRight: 20,
  },
  typeCheckboxSelected: {
    backgroundColor: "#FFEBEE",
    borderRadius: 6,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: "#B0BEC5",
    borderRadius: 4,
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxSelected: {
    borderColor: "#DC143C",
    backgroundColor: "#DC143C",
  },
  checkmark: {
    color: "white",
    fontWeight: "bold",
    fontSize: 12,
  },
  typeLabel: {
    fontSize: 16,
    color: "#546E7A",
    fontWeight: '500',
  },
  typeLabelSelected: {
    color: "#DC143C",
    fontWeight: "bold",
  },

  // Input Section
  inputSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    paddingHorizontal: 16,
  },
  inputGroup: {
    flex: 1,
    marginHorizontal: 4,
  },
  inputLabel: {
    fontSize: 14,
    color: '#546E7A',
    fontWeight: '500',
    textAlign: 'left',
    marginBottom: 4,
    paddingHorizontal: 4,
  },
  //   input: {
  //     flex: 1,
  //     backgroundColor: 'white',
  //     padding: 12,
  //     borderRadius: 20,
  //     borderWidth: 1,
  //     borderColor: '#E0E0E0',
  //     marginHorizontal: 4,
  //     fontSize: 16,
  //     paddingVertical: 10,
  //   },

  // Button Row for ADD MORE
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 10,
    marginBottom: 20,
    paddingHorizontal: 16,
  },
  buttonPlaceholder: {
    flex: 1,
  },
  addMoreButton: {
    marginTop: 10,
    backgroundColor: "#DC143C",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    alignItems: 'center',
  },
  addMoreText: {
    color: 'white',
    fontSize: 14,
    fontWeight: "bold",
  },

  // Bids Container
  bidsContainer: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 8,
    marginTop: 8,
    marginHorizontal: 16,
  },
  bidsTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 12,
    color: '#263238',
  },
  bidItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#ECEFF1',
  },
  bidText: {
    fontSize: 14,
    color: '#455A64',
  },

  // Bottom Bar for Submit Button
  bottomBar: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: "#E0E0E0",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between", // pushes inputs to corners
    alignItems: "center",
    paddingHorizontal: 16,
    marginTop: 12,
  },

  input: {
    flex: 1,
    height: 50,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 14,
    backgroundColor: "#fff",
  },

  // To add spacing between them
  inputLeft: {
    marginRight: 8,
  },
  inputRight: {
    marginLeft: 8,
  },

});