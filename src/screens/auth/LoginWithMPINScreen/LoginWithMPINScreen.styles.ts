// src/screens/auth/LoginWithMPINScreen/LoginWithMPINScreen.styles.ts - Welcome banner design
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 40,
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFE5E5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  icon: {
    fontSize: 24,
    color: '#E91E63',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#E91E63',
    letterSpacing: 1,
  },
  welcomeBanner: {
    backgroundColor: '#E91E63',
    borderRadius: 20,
    paddingVertical: 30,
    paddingHorizontal: 20,
    marginVertical: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  bannerContent: {
    alignItems: 'center',
    position: 'relative',
  },
  bannerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 2,
    textAlign: 'center',
  },
  characterContainer: {
    position: 'absolute',
    top: -10,
    right: -40,
  },
  character: {
    fontSize: 40,
    transform: [{ rotate: '15deg' }],
  },
  formContainer: {
    flex: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mpinLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 30,
  },
  mpinContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
    position: 'relative',
  },
  mpinBox: {
    width: 60,
    height: 60,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FAFAFA',
    marginHorizontal: 10,
  },
  mpinBoxText: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#333',
  },
  hiddenInput: {
    position: 'absolute',
    opacity: 0,
    width: 1,
    height: 1,
  },
  buttonContainer: {
    width: '100%',
    marginBottom: 20,
  },
  forgotContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  forgotText: {
    fontSize: 14,
    color: '#E91E63',
    textDecorationLine: 'underline',
    fontWeight: '500',
  },
  fingerprintContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  fingerprintButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fingerprintIcon: {
    fontSize: 30,
  },
  footerContainer: {
    alignItems: 'center',
  },
  footerText: {
    fontSize: 11,
    color: '#999',
    textAlign: 'center',
  },
});