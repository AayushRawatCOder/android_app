// // src/screens/profile/SingleDigitBulkScreen/SingleDigitBulkScreen.styles.ts
// import { StyleSheet } from "react-native";

// export const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#F5F5F5",
//   },
//   header: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//     paddingHorizontal: 20,
//     paddingVertical: 12,
//     backgroundColor: "#fff",
//     borderBottomWidth: 1,
//     borderBottomColor: "#e0e0e0",
//   },
//   backButton: {
//     flexDirection: "row",
//     alignItems: "center",
//   },
//   backIcon: {
//     fontSize: 20,
//     color: "blue",
//     marginRight: 4,
//   },
//   backText: {
//     fontSize: 16,
//     color: "blue",
//   },
//   headerTitle: {
//     fontSize: 16,
//     fontWeight: "bold",
//     color: "#333",
//     textAlign: "center",
//     flex: 1,
//     marginHorizontal: 10,
//   },
//   balance: {
//     fontSize: 16,
//     fontWeight: "600",
//     color: "#4CAF50",
//   },
//   content: {
//     flex: 1,
//   },
//   contentContainer: {
//     padding: 20,
//   },
//   timeDisplay: {
//     backgroundColor: "#fff",
//     padding: 16,
//     borderRadius: 8,
//     marginBottom: 16,
//     alignItems: "center",
//   },
//   timeTitle: {
//     fontSize: 14,
//     color: "#666",
//     marginBottom: 4,
//   },
//   timeValue: {
//     fontSize: 18,
//     fontWeight: "bold",
//     color: "#333",
//   },
//   gameInfo: {
//     backgroundColor: "#e3f2fd",
//     padding: 12,
//     borderRadius: 8,
//     marginBottom: 16,
//   },
//   gameStatus: {
//     fontSize: 14,
//     fontWeight: "600",
//     color: "#1976d2",
//   },
//   bidTime: {
//     fontSize: 12,
//     color: "#666",
//     marginTop: 4,
//   },
//   pointsSection: {
//     backgroundColor: "#fff",
//     padding: 16,
//     borderRadius: 8,
//     marginBottom: 16,
//   },
//   sectionTitle: {
//     fontSize: 16,
//     fontWeight: "bold",
//     color: "#333",
//     marginBottom: 12,
//   },
//   pointsInput: {
//     borderWidth: 1,
//     borderColor: "#ddd",
//     borderRadius: 8,
//     padding: 12,
//     fontSize: 16,
//     textAlign: "center",
//     fontWeight: "600",
//   },
//   controls: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginBottom: 16,
//   },
//   controlButton: {
//     backgroundColor: "#3b82f6",
//     paddingVertical: 10,
//     paddingHorizontal: 20,
//     borderRadius: 8,
//     flex: 1,
//     marginHorizontal: 4,
//     alignItems: "center",
//   },
//   controlText: {
//     color: "#fff",
//     fontWeight: "600",
//   },
//   numberGridSection: {
//     backgroundColor: "#fff",
//     padding: 16,
//     borderRadius: 8,
//     marginBottom: 16,
//   },
//   numberGrid: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     justifyContent: "space-between",
//   },
//   numberButton: {
//     width: "18%",
//     aspectRatio: 1,
//     backgroundColor: "#f8f9fa",
//     justifyContent: "center",
//     alignItems: "center",
//     borderRadius: 8,
//     marginBottom: 10,
//     borderWidth: 2,
//     borderColor: "#e9ecef",
//   },
//   selectedNumber: {
//     backgroundColor: "#3b82f6",
//     borderColor: "#2563eb",
//   },
//   numberText: {
//     fontSize: 18,
//     fontWeight: "bold",
//     color: "#495057",
//   },
//   selectedNumberText: {
//     color: "#fff",
//   },
//   summarySection: {
//     backgroundColor: "#fff",
//     padding: 16,
//     borderRadius: 8,
//     marginBottom: 16,
//   },
//   summaryTitle: {
//     fontSize: 16,
//     fontWeight: "bold",
//     color: "#333",
//     marginBottom: 12,
//   },
//   summaryRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: 8,
//     paddingVertical: 4,
//   },
//   summaryLabel: {
//     fontSize: 14,
//     color: "#666",
//     flex: 1,
//   },
//   summaryValue: {
//     fontSize: 14,
//     fontWeight: "600",
//     color: "#333",
//     flex: 1,
//     textAlign: "right",
//   },
//   totalAmount: {
//     color: "#dc2626",
//     fontSize: 16,
//     fontWeight: "bold",
//   },
//   previewSection: {
//     backgroundColor: "#fff",
//     padding: 16,
//     borderRadius: 8,
//     marginBottom: 16,
//   },
//   previewTitle: {
//     fontSize: 16,
//     fontWeight: "bold",
//     color: "#333",
//     marginBottom: 12,
//   },
//   previewGrid: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//   },
//   previewDigit: {
//     alignItems: "center",
//     marginRight: 12,
//     marginBottom: 8,
//     padding: 8,
//     backgroundColor: "#f8f9fa",
//     borderRadius: 6,
//     minWidth: 50,
//   },
//   previewDigitText: {
//     fontSize: 16,
//     fontWeight: "bold",
//     color: "#333",
//   },
//   previewPointsText: {
//     fontSize: 12,
//     color: "#666",
//     marginTop: 2,
//   },
//   bottomSection: {
//     backgroundColor: "#fff",
//     padding: 20,
//     borderTopWidth: 1,
//     borderTopColor: "#e0e0e0",
//   },
//   tabs: {
//     flexDirection: "row",
//     marginBottom: 16,
//     backgroundColor: "#f5f5f5",
//     borderRadius: 8,
//     padding: 4,
//   },
//   tab: {
//     flex: 1,
//     paddingVertical: 8,
//     alignItems: "center",
//     borderRadius: 6,
//   },
//   activeTab: {
//     backgroundColor: "#fff",
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.1,
//     shadowRadius: 2,
//     elevation: 2,
//   },
//   tabText: {
//     fontSize: 14,
//     color: "#666",
//     fontWeight: "500",
//   },
//   activeTabText: {
//     color: "#3b82f6",
//     fontWeight: "600",
//   },
//   actionButtons: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//   },
//   clearButton: {
//     paddingVertical: 12,
//     paddingHorizontal: 24,
//     borderWidth: 1,
//     borderColor: "#dc2626",
//     borderRadius: 8,
//     flex: 1,
//     marginRight: 8,
//     alignItems: "center",
//   },
//   clearText: {
//     color: "#dc2626",
//     fontWeight: "600",
//   },
//   submitButton: {
//     backgroundColor: "#3b82f6",
//     paddingVertical: 12,
//     paddingHorizontal: 24,
//     borderRadius: 8,
//     flex: 2,
//     marginLeft: 8,
//     alignItems: "center",
//   },
//   submitButtonDisabled: {
//     backgroundColor: "#9ca3af",
//   },
//   submitText: {
//     color: "#fff",
//     fontWeight: "bold",
//     fontSize: 16,
//   },
// });
// SingleDigitBulkScreen.styles.ts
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
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 30,
    gap: 12,
  },
  numberButton: {
    width: (width - 80) / 3, // 3 buttons per row with margins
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
});