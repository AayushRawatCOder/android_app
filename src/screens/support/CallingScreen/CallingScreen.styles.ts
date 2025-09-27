// src/screens/support/CallingScreen/CallingScreen.styles.ts
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 6,
    backgroundColor: 'transparent'
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#CC0E2E',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14, 
    textAlign:'center'
  },
  backIcon: {
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight:'bold'
  },
  headerTitleWrap: {
    flexDirection: 'column'
  },
  headerName: {
    fontSize: 14,
    color: '#111827',
    fontWeight: '600'
  },
  headerStatus: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 2
  },
  content: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    marginTop: 10,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    paddingTop: 28,
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  topSpacer: {
    height: 4
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center'
  },
  logoRing: {
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center'
  },
  logo: {
    width: 160,
    height: 64,
    resizeMode: 'contain'
  },
  bottomBarWrap: {
    width: '100%',
    alignItems: 'center',
    paddingBottom: 18
  },
  bottomBar: {
    width: '88%',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 10,
    elevation: 8
  },
  ctl: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#0B0713',
    alignItems: 'center',
    justifyContent: 'center'
  },
  ctlIcon: {
    fontSize: 20,
    color: '#FFFFFF'
  },
  micCtl: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#0B0713',
    alignItems: 'center',
    justifyContent: 'center'
  },
  micIcon: {
    fontSize: 20,
    color: '#FFFFFF'
  },
  endCtl: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#D80F2B',
    alignItems: 'center',
    justifyContent: 'center'
  },
  endIconWrap: {
    transform: [{ rotate: '135deg' }]
  },
  endIcon: {
    fontSize: 22,
    color: '#FFFFFF',
    transform: [{ rotate: '-135deg' }]
  }
})
