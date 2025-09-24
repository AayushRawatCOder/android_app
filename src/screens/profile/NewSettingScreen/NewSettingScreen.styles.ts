// src/screens/profile/SettingsScreen/SettingsScreen.styles.ts
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E6F0EB", // light background like in screenshot
  },

  // ===== HEADER =====
  header: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#D32F2F", // red top bar
    paddingVertical: 14,
    paddingHorizontal: 12,
    justifyContent: "space-between",
  },
  backIcon: {
    fontSize: 20,
    color: "#fff",
    marginRight: 8,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
    textTransform: "uppercase",
  },
  placeholder: {
    width: 20,
  },

  // ===== CONTENT =====
  content: {
    flex: 1,
    padding: 12,
  },

  // ===== CARD CONTAINERS =====
  card: {
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingVertical: 10,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
    elevation: 2,
  },
  cardTitle: {
    backgroundColor: "#D32F2F",
    color: "#fff",
    fontWeight: "600",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    fontSize: 14,
  },

  // ===== ROWS =====
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderBottomWidth: 0.5,
    borderColor: "#ddd",
  },
  rowText: {
    fontSize: 14,
    color: "#333",
  },

  // ===== EXPANDABLE =====
  expandHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#D32F2F",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  expandTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
  },
});
