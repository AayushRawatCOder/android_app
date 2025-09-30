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
    width: (width - 80) / 5, // 3 buttons per row with margins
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
});