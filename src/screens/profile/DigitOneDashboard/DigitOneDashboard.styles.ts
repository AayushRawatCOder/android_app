import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E8F5E8",
  },
  header: {
    backgroundColor: "#DC143C",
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
  backButton: {
    padding: 8,
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
    flex: 1,
    textAlign: "center",
    marginLeft: -24,
  },
  balanceContainer: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  balance: {
    color: "#DC143C",
    fontSize: 14,
    fontWeight: "bold",
  },
  bannerContainer: {
    backgroundColor: "#DC143C",
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  bannerText: {
    color: "#FFFFFF",
    fontSize: 12,
    textAlign: "center",
  },
  card: {
    width: 250,
    borderRadius: 10,
    overflow: "hidden",
    alignSelf: "center",
    marginVertical: 10,
    backgroundColor: "#fff",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  cardHeader: {
    backgroundColor: "#D70F2F",
    paddingVertical: 8,
    alignItems: "center",
  },
  headerText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  cardBody: {
    backgroundColor: "#fff",
    paddingVertical: 12,
    alignItems: "center",
  },
  CardnumberText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000",
  },
  tabs: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  tab: {
    backgroundColor: "#F0F0F0",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    marginRight: 8,
  },
  activeTab: {
    backgroundColor: "#DC143C",
  },
  tabText: {
    color: "#666666",
    fontSize: 12,
    fontWeight: "500",
  },
  activeTabText: {
    color: "#FFFFFF",
  },
  content: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  gameCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    marginBottom: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  gameRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  timeSection: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  clockIcon: {
    width: 20,
    height: 20,
    marginRight: 8,
  },
  clockText: {
    fontSize: 16,
  },
  timeText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333333",
  },
  numberSection: {
    alignItems: "center",
    flex: 1,
  },
  numberCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#333333",
    alignItems: "center",
    justifyContent: "center",
  },
  numberText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  playSection: {
    alignItems: "flex-end",
    flex: 1,
  },
  playBtn: {
    backgroundColor: "#4CAF50",
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 15,
  },
  playText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "bold",
  },
  statusRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  statusText: {
    fontSize: 12,
    fontWeight: "500",
  },
  closedStatus: {
    color: "#DC143C",
  },
  runningStatus: {
    color: "#4CAF50",
  },
  lastBid: {
    fontSize: 12,
    color: "#666666",
  },
});