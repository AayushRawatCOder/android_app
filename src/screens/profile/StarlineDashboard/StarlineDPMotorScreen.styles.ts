import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D70F2F',
    paddingHorizontal: 12,
    paddingVertical: 14,
    justifyContent: 'space-between',
  },
  backArrow: {
    color: '#fff',
    fontSize: 22,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  walletBox: {
    backgroundColor: '#fff',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  walletText: {
    color: '#D70F2F',
    fontWeight: '600',
  },

  // Content
  content: {
    padding: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginHorizontal: 4,
  },
  addMoreButton: {
    marginTop: 20,
    backgroundColor: '#D70F2F',
    borderRadius: 20,
    alignSelf: 'center',
    paddingHorizontal: 24,
    paddingVertical: 10,
  },
  addMoreText: {
    color: '#fff',
    fontWeight: '600',
  },

  // Bottom bar
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderColor: '#eee',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  bottomTab: {
    flex: 1,
    textAlign: 'center',
    fontWeight: '500',
  },
  submitButton: {
    backgroundColor: '#D70F2F',
    borderRadius: 20,
    paddingHorizontal: 22,
    paddingVertical: 10,
  },
  submitText: {
    color: '#fff',
    fontWeight: '600',
  },
  // Tabs Styles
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
});
