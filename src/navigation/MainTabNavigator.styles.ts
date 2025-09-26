import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  tabBar: {
    backgroundColor: '#000',
    borderTopWidth: 1,
    borderTopColor: '#000',
    height: 70,
    paddingBottom: 5,
    paddingTop: 5,
    shadowColor: '#D70F2F',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 8,
  },
  tabBarLabel: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 4,
  },
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 24,
  },
  homeIconContainer: {
    // width: 40,
    // height: 40,
    // borderRadius: 20,
    // backgroundColor: '#D32F2F',
    // justifyContent: 'center',
    // alignItems: 'center',
    // marginTop: -10,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 24,
  },
});