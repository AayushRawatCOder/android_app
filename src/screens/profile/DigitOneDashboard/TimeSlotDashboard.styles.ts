// TimeSlotDashboard.styles.ts
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 10,
  },
  header: {
    backgroundColor: "#D32F2F",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  backText: {
    color: "#fff",
    fontSize: 18,
    marginRight: 10,
  },
  headerTitle: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 20,
    justifyContent: "flex-start",
    gap: 12,
  },
  card: {
    width: "45%",
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  icon: {
    fontSize: 28,
    color: "#D32F2F",
    marginBottom: 8,
  },
  cardText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },

  iconBackground: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#D2042D',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
  },
  optionIcon: {
    width: 60,
    height: 40,
    resizeMode: 'contain',
  },
});


