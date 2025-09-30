// TimeSlotDashboard.styles.ts
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    backgroundColor: '#D70F2F',
    paddingTop: 10,
    paddingBottom: 15,
    paddingHorizontal: 20,
    height: 90,
    display:'flex',
    flexDirection:'row',
    alignItems:'flex-end'
  },
  backIcon: {
    color: '#FFFFFF',
    fontSize: 24,
    marginRight: 12,
    fontWeight: '600',
  },
  backText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 20,
    justifyContent: "flex-start",
    gap: 12,
    marginLeft:20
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


