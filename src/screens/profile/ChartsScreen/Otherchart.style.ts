import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#D70F2F',
    paddingHorizontal: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 80,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'flex-end'
  },
  backIcon: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 1,
    marginLeft:10
  },
  placeholder: {
    width: 24,
  },
  content: {
    flex: 1,
    paddingTop: 16,
  },
  tabContainer: {
    backgroundColor: '#f0ececff',
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    borderRadius:20,
    marginBottom:10,
    width:"89%",
    alignSelf:'center',
    justifyContent:'center'
  },
  tabButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: width * 0.9,
  },
  tabButtonHalf: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  activeTabButton: {
    backgroundColor: '#D70F2F',
    borderColor: '#D70F2F',
  },
  tabText: {
    color: '#000000',
    fontWeight: 'normal',
    fontSize: 16,
  },
  activeTabText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  listContainer: {
    flex: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderRadius: 20,
    borderColor: '#c7c4c4ff',
    width: '90%',
    alignSelf: 'center',
    overflow: 'hidden'
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    paddingHorizontal: 16,
    marginBottom: 2,
    borderLeftWidth: 0,
    borderRightWidth: 0,
    borderBottomWidth: 1,
    borderColor: '#c7c4c4ff',
  },
  iconContainer: {
    marginRight: 16,
  },
  chartIcon: {
    width: 40,
    height: 40,
    backgroundColor: '#D70F2F',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chartIconText: {
    fontSize: 20,
    color: '#FFFFFF',
  },
  listText: {
    fontSize: 16,
    color: '#333333',
    fontWeight: '500',
  },
});