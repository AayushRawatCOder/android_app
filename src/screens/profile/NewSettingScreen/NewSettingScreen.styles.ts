import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E6F0EB",
  },
  header: {
    flexDirection: "row",
    alignItems: 'flex-end',
    backgroundColor: "#D32F2F",
    paddingVertical: 14,
    paddingHorizontal: 12,
    height:90
  },
  backIcon: {
    fontSize: 20,
    color: "#fff",
    marginRight: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    textTransform: "uppercase",
  },
  placeholder: {
    width: 20,
  },
  content: {
    flex: 1,
    padding: 12,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 8,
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
  expandIcon: {
    fontSize: 14,
    color: "#fff",
  },
});