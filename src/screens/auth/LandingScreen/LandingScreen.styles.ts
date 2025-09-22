import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F8F8',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingBottom: 40,
  },
  logoContainer: {
    flex: 2,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  logoImage: {
    width: 300, 
    height: 200, 
    marginRight: 10, 
  },
  logoSana: {
    fontSize: 48,
    fontWeight: '700',
    color: '#060707ff',
    letterSpacing: 1,
    fontFamily: 'Montserrat-Bold',
  },
  logo777: {
    fontSize: 48,
    fontWeight: '700',
    color: '#DC2626',
    letterSpacing: 1,
    fontFamily: 'Montserrat-Bold',
  },
  welcomeContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  welcomeText: {
    fontSize: 16,
    color: '#757575',
    textAlign: 'center',
    lineHeight: 24,
  },
  buttonContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  footerContainer: {
    alignItems: 'center',
    paddingBottom: 20,
  },
  footerText: {
    fontSize: 14,
    color: '#757575',
    fontWeight: '500',
    marginBottom: 8,
  },
  versionText: {
    fontSize: 12,
    color: '#9E9E9E',
    marginBottom: 4,
  },
  copyrightText: {
    fontSize: 10,
    color: '#9E9E9E',
    textAlign: 'center',
  },
});