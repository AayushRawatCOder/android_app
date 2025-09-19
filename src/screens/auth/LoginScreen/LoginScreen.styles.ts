// 2. src/screens/auth/LoginScreen/LoginScreen.styles.ts
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 32,
    justifyContent: 'space-between',
  },
  logoContainer: {
    alignItems: 'center',
    paddingTop: 32,
  },
  logo: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#E91E63',
    letterSpacing: 2,
  },
  formContainer: {
    flex: 2,
    justifyContent: 'center',
    gap: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FCE4EC',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  icon: {
    fontSize: 32,
    color: '#E91E63',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#E91E63',
    letterSpacing: 1,
  },
  inputContainer: {
    marginBottom: 16,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    backgroundColor: '#FFFFFF',
    color: '#212121',
  },
  forgotPasswordContainer: {
    alignItems: 'flex-end',
    marginBottom: 8,
  },
  forgotPasswordText: {
    fontSize: 14,
    color: '#E91E63',
    textDecorationLine: 'underline',
    fontWeight: '500',
  },
  loginButton: {
    marginTop: 16,
  },
  linkContainer: {
    alignItems: 'center',
    marginTop: 24,
  },
  link: {
    fontSize: 16,
    color: '#757575',
    textAlign: 'center',
  },
  linkBold: {
    fontWeight: 'bold',
    color: '#E91E63',
  },
  footerContainer: {
    alignItems: 'center',
    paddingBottom: 32,
  },
  footerText: {
    fontSize: 14,
    color: '#757575',
    fontWeight: '500',
  },
});