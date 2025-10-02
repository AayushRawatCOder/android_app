import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#fff" },
  container: { flex: 1 },

  header: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#d32f2f",
    padding: 12,
    justifyContent: "space-between",
  },
  backArrow: { fontSize: 20, color: "#fff" },
  headerTitle: { flex: 1, color: "#fff", fontWeight: "600", marginLeft: 10 },
  wallet: { flexDirection: "row", alignItems: "center" },
  walletText: { color: "#fff", marginLeft: 4 },

  inputSection: { padding: 15 },

  dropdown: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  dropdownText: { color: "#333" },

  checkboxRow: {
    flexDirection: "row",
    marginTop: 15,
    justifyContent: "space-around",
  },
  checkbox: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    paddingVertical: 6,
    paddingHorizontal: 16,
  },
  checkboxActive: {
    backgroundColor: "#d32f2f20",
    borderColor: "#d32f2f",
  },
  checkboxLabel: { color: "#000", fontWeight: "500" },

  tripleInputRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
  },
  digitInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 12,
    marginHorizontal: 4,
    alignItems: "center",
  },
  digitText: { color: "#666" },

  pointsRow: { flexDirection: "row", marginTop: 15, alignItems: "center" },
  pointsInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    paddingHorizontal: 10,
    height: 45,
    marginRight: 10,
  },
  addButton: {
    backgroundColor: "#d32f2f",
    borderRadius: 6,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  addButtonText: { color: "#fff", fontWeight: "600" },

  tableHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 12,
    borderBottomWidth: 1,
    borderColor: "#eee",
    backgroundColor: "#f5f5f5",
  },
  tableHeaderText: { flex: 1, fontWeight: "600", color: "#555", textAlign: "center" },

  scrollView: { flex: 1 },

  entryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 12,
    borderBottomWidth: 1,
    borderColor: "#eee",
    alignItems: "center",
  },
  entryDigit: { flex: 1, textAlign: "center", color: "#000" },
  entryPoints: { flex: 1, textAlign: "center", color: "#000" },
  entryGameType: { flex: 1, textAlign: "center", color: "green" },

  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 12,
    borderTopWidth: 1,
    borderColor: "#eee",
    alignItems: "center",
  },
  summaryContainer: { flexDirection: "row" },
  summaryItem: { alignItems: "center", marginRight: 20 },
  summaryValue: { fontWeight: "700", fontSize: 16 },
  summaryLabel: { color: "#555", fontSize: 12 },

  submitButton: {
    backgroundColor: "#d32f2f",
    borderRadius: 6,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  submitText: { color: "#fff", fontWeight: "700" },
  // Add these to your existing styles
modalOverlay: {
  flex: 1,
  backgroundColor: 'rgba(0, 0, 0, 0.5)',
  justifyContent: 'center',
  alignItems: 'center',
},
modalContent: {
  backgroundColor: 'white',
  borderRadius: 12,
  padding: 20,
  width: '80%',
  maxWidth: 300,
},
modalHeader: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 20,
  paddingBottom: 10,
  borderBottomWidth: 1,
  borderBottomColor: '#eee',
},
modalTitle: {
  fontSize: 18,
  fontWeight: 'bold',
  color: '#333',
},
modalClose: {
  fontSize: 20,
  color: '#666',
  padding: 5,
},
gameTypeOption: {
  flexDirection: 'row',
  alignItems: 'center',
  padding: 15,
  borderRadius: 8,
  marginBottom: 10,
  borderWidth: 1,
  borderColor: '#eee',
},
gameTypeIcon: {
  marginRight: 12,
},
gameTypeIconText: {
  fontSize: 20,
},
gameTypeOptionText: {
  flex: 1,
  fontSize: 14,
  fontWeight: '500',
  color: '#333',
},
gameTypeBadge: {
  paddingHorizontal: 8,
  paddingVertical: 4,
  borderRadius: 12,
},
gameTypeBadgeText: {
  fontSize: 12,
  color: '#fff',
},
});
