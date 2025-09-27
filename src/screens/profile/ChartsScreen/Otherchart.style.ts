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
    paddingHorizontal: 16,
    marginBottom: 16,
    alignItems: 'center',
  },
  tabButton: {
    backgroundColor: '#D70F2F',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 25,
    minWidth: width * 0.6,
    alignItems: 'center',
  },
  tabText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  listContainer: {
    flex: 1,
    // paddingHorizontal: 16,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderRadius:20,
    borderColor: '#c7c4c4ff',
    width:'90%',
    alignSelf:'center',
    overflow:'hidden'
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
    // borderTopWidth: 1,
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